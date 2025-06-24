import * as XLSX from "xlsx";
import { CFCODataArraySchema, CFCODataRow } from "./models";
import { ExecuteListLookEntries } from "../list/list_lookup_entries";
import { ListLookupEntriesRequestSchema } from "../list/models";

// --------------- Interface --------------------
interface ExcelRow {
  Type: "CF" | "CO";
  Identifier: string;
  Description: string;
  Parent: string;
  "Comment 1": string;
  "Comment 2": string;
  NewData: string | null;
}

interface IdentifierEntry {
  id: string;
  identifier: string;
  description: string;
}

interface ResponseGroup {
  availableIdentifiers: IdentifierEntry[];
  identifier: string;
  description: string;
  lookupVersionDetails: {
    id: string;
    versionName: string;
  };
}

interface ResponseData {
  list: ResponseGroup[];
}
interface FlattenedEntry {
  Type: "CF" | "CO";
  Identifier: string;
  Description: string;
  versionName: string;
}

type ComparedRow = {
  Type: "CF" | "CO";
  Identifier: string;
  Description: string;
  Parent?: string;
  "Comment 1"?: string;
  "Comment 2"?: string;
  "Old Value": string;
  "New Value": string;
  "Change Type": ChangeType;
};
enum ChangeType {
  UNCHANGED = "UNCHANGED",
  MODIFIED = "MODIFIED",
  ADDED = "ADDED",
  REMOVED = "REMOVED",
}

// ---------------------- Excel Parser ----------------------

export function extractCFCOData(fileBuffer: Buffer): CFCODataRow[] {
  const workbook = XLSX.read(fileBuffer, { type: "buffer" });
  const cfcoSheet = workbook.SheetNames.find(
    (name) => name.trim().toLowerCase() === "cfco",
  );

  if (!cfcoSheet) throw new Error("CFCO sheet not found");

  const sheet = workbook.Sheets[cfcoSheet];
  const jsonData = XLSX.utils.sheet_to_json(sheet, { defval: "" });

  const result = CFCODataArraySchema.safeParse(jsonData);
  if (!result.success) {
    console.error(result.error.format());
    throw new Error("Validation failed for CFCO data");
  }

  return result.data;
}

// ---------------------- Main Logic ----------------------

export async function processUploadedCFCOFile(
  file: Blob,
  lookupVersionId: string,
) {
  if (!file || !(file instanceof Blob)) {
    return {
      error: true,
      status: 400,
      response: { message: "Invalid file" },
    };
  }

  const payload = {
    filters: {
      type: "CF",
      productTypeId: lookupVersionId,
    },
    includeFields: {
      lookupVersions: ["id", "versionName"],
      availableIdentifiers: ["id", "identifier", "description"],
      lookupEntries: ["identifier", "description"],
    },
    showMapping: true,
    maxPageLimit: true,
    getLatestVersionData: true,
  };

  const [res] = await ExecuteListLookEntries(
    ListLookupEntriesRequestSchema.parse(payload),
  );

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  let parsedData: CFCODataRow[];
  try {
    parsedData = extractCFCOData(buffer);
  } catch (err) {
    return {
      error: true,
      status: 400,
      response: { message: (err as Error).message },
    };
  }

  const compareData = await compareDescriptions(
    parsedData as ExcelRow[],
    res as ResponseData,
  );

  return {
    error: false,
    status: 200,
    response: {
      data: compareData,
    },
  };
}

// ---------------------- Async Comparison Logic ----------------------

async function compareDescriptions(
  excelData: ExcelRow[],
  responseData: ResponseData,
): Promise<ComparedRow[]> {
  const flattened: FlattenedEntry[] = await flatternData(responseData);

  const result: ComparedRow[] = [];
  const seenIdentifiers = new Set<string>();

  for (const excelEntry of excelData) {
    const match = flattened.find(
      (item) =>
        item.Identifier === excelEntry.Identifier &&
        item.Type === excelEntry.Type,
    );

    seenIdentifiers.add(excelEntry.Identifier);

    if (!match) {
      // New entry in Excel, not found in DB
      result.push({
        "Change Type": ChangeType.ADDED,
        ...excelEntry,
        "Old Value": "",
        "New Value": excelEntry.Description,
      });
      continue;
    }

    const isChanged =
      match.Description.trim() !== excelEntry.Description.trim();

    result.push({
      "Change Type": isChanged ? ChangeType.MODIFIED : ChangeType.UNCHANGED,
      ...excelEntry,
      "Old Value": match.Description,
      "New Value": isChanged ? excelEntry.Description : "--",
    });
  }

  // Find deleted items (present in DB but not in Excel)
  for (const dbEntry of flattened) {
    if (!seenIdentifiers.has(dbEntry.Identifier)) {
      result.push({
        Type: dbEntry.Type,
        Identifier: dbEntry.Identifier,
        Description: "",
        Parent: "",
        "Comment 1": "",
        "Comment 2": "",
        "Old Value": dbEntry.Description,
        "New Value": "",
        "Change Type": ChangeType.REMOVED,
      });
    }
  }

  return result;
}

const flatternData = async (responseData: ResponseData) => {
  const flattened: FlattenedEntry[] = [];
  for (const group of responseData.list) {
    // Add CF
    flattened.push({
      Type: "CF",
      Identifier: group.identifier,
      Description: group.description || "",
      versionName: group.lookupVersionDetails?.versionName || "",
    });

    // Add COs
    for (const co of group.availableIdentifiers || []) {
      flattened.push({
        Type: "CO",
        Identifier: co.identifier,
        Description: co.description || "",
        versionName: group.lookupVersionDetails?.versionName || "",
      });
    }
  }
  return flattened;
};
