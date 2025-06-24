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

interface ComparedRow extends ExcelRow {
  "Old Value"?: string;
  "New Value"?: string;
  "Change Detect": boolean;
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
  // Flatten CF and CO entries
  const flattened: FlattenedEntry[] = [];

  for (const group of responseData.list) {
    // Add CF entry
    flattened.push({
      Type: "CF",
      Identifier: group.identifier,
      Description: group.description || "",
      versionName: group.lookupVersionDetails?.versionName || "",
    });

    // Add each CO entry under that CF
    for (const co of group.availableIdentifiers || []) {
      flattened.push({
        Type: "CO",
        Identifier: co.identifier,
        Description: co.description || "",
        versionName: group.lookupVersionDetails?.versionName || "",
      });
    }
  }

  const result: ComparedRow[] = [];

  for (const excelEntry of excelData) {
    const match = flattened.find(
      (item) =>
        item.Identifier === excelEntry.Identifier &&
        item.Type === excelEntry.Type,
    );

    if (!match) {
      // Identifier not found in backend, mark as changed
      result.push({
        ...excelEntry,
        "Old Value": "",
        "New Value": excelEntry.Description,
        "Change Detect": true,
      });
      continue;
    }

    const isChanged =
      match.Description.trim() !== excelEntry.Description.trim();

    result.push({
      ...excelEntry,
      "Old Value": match.Description,
      "New Value": isChanged ? excelEntry.Description : "",
      "Change Detect": isChanged,
    });
  }

  return result;
}
