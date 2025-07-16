import { orderHistories } from "@/db/schema";
import { desc, eq, and } from "drizzle-orm";
import { incrementNumericString } from "./increment_numric_string";
import { BASE_SUBM_VERSION } from "@/constants/api/constants/submission_versions";
import { TxType } from "@/constants/api/types/db_types";

export const getNewSubmissionNumber = async (
  itemNumber: string,
  itemNumberVersion: string,
  tx: TxType,
) => {
  const result = await tx
    .select({ submissionVersion: orderHistories.submissionVersion })
    .from(orderHistories)
    .where(
      and(
        eq(orderHistories.itemNumber, itemNumber),
        eq(orderHistories.itemNumberVersion, itemNumberVersion),
      ),
    )
    .orderBy(desc(orderHistories.submissionVersion))
    .limit(1);

  const currLatestSubmissionVersion =
    result.length > 0 ? result[0].submissionVersion : BASE_SUBM_VERSION;

  return incrementNumericString(currLatestSubmissionVersion);
};
