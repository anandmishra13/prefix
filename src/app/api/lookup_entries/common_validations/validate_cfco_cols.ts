import { ZodIssueCode } from "zod";
import { CFCODataArraySchema } from "../common_models/cfco_file_entries_schema";
import { CustomAPIError } from "@/utils/api/custom_error";

export const validateCFCOsColumns = (newCFCOs: object) => {
  const res = CFCODataArraySchema.safeParse(newCFCOs);

  if (res.success) return res.data;

  // Collect missing columns and other errors
  const missingColumns: string[] = [];
  const otherErrors: string[] = [];

  res.error.issues.forEach((issue) => {
    switch (issue.code) {
      case ZodIssueCode.unrecognized_keys:
        // extra column(s)
        otherErrors.push(
          `Unexpected column${issue.keys.length > 1 ? "s" : ""}: ${issue.keys.join(", ")}`,
        );
        break;

      case ZodIssueCode.invalid_type:
        // Check if it's a missing column (received is "undefined")
        if ("received" in issue && issue.received === "undefined") {
          missingColumns.push(issue.path.join("."));
        } else if ("expected" in issue) {
          // It's a type mismatch
          otherErrors.push(
            `Column ${issue.path.join(".")} should be of type ${issue.expected}`,
          );
        }
        break;

      default:
        // fallback for any other Zod errors
        otherErrors.push(`${issue.path.join(".")}: ${issue.message}`);
        break;
    }
  });

  // Format the error message
  let errMsg = "Excel Issue: ";

  if (missingColumns.length > 0) {
    // Format missing columns message
    if (missingColumns.length === 1) {
      errMsg += `${missingColumns[0]} is missing in the Excel`;
    } else if (missingColumns.length === 2) {
      errMsg += `${missingColumns[0]} and ${missingColumns[1]} are missing in the Excel`;
    } else {
      const lastColumn = missingColumns.pop();
      errMsg += `${missingColumns.join(", ")} and ${lastColumn} are missing in the Excel`;
    }
  }

  // Add other errors if any
  if (otherErrors.length > 0) {
    if (missingColumns.length > 0) {
      errMsg += `. Additionally: ${otherErrors.join(", ")}`;
    } else {
      errMsg += otherErrors.join(", ");
    }
  }

  throw new CustomAPIError({
    clientMessage: errMsg,
    innerError: errMsg,
    statusCode: 400,
  });
};
