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
): Promise<ExcelRow[]> {
  const updatedRows: ExcelRow[] = [];

  for (const excelEntry of excelData) {
    if (excelEntry.Type === "CF") {
      const cfMatch = responseData.list.find(
        (group) => group.identifier === excelEntry.Identifier,
      );

      if (cfMatch) {
        if (cfMatch.description !== excelEntry.Description) {
          updatedRows.push({
            ...excelEntry,
            Description: cfMatch.description,
            NewData: excelEntry.Description?.trim() || null,
          });
        } else {
          updatedRows.push({ ...excelEntry, NewData: null });
        }
      } else {
        updatedRows.push({ ...excelEntry, NewData: null });
      }
    }

    if (excelEntry.Type === "CO") {
      let matchFound = false;

      for (const group of responseData.list) {
        const coMatch = group.availableIdentifiers.find(
          (item) => item.identifier === excelEntry.Identifier,
        );

        if (coMatch) {
          matchFound = true;

          if (coMatch.description !== excelEntry.Description) {
            updatedRows.push({
              ...excelEntry,
              Description: coMatch.description,
              NewData: excelEntry.Description?.trim() || null,
            });
          } else {
            updatedRows.push({ ...excelEntry, NewData: null });
          }

          break; // stop once matched
        }
      }

      if (!matchFound) {
        updatedRows.push({ ...excelEntry, NewData: null });
      }
    }
  }

  return updatedRows;
}
