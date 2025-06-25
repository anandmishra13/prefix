import db from "@/db/client";
import { eq } from "drizzle-orm";
import { users } from "@/db/schema";

export const findOrInitUser = async (
  azureUserToken: string,
): Promise<[object, number]> => {
  const [azureUserId, name] = await validateAndGetAzureId(azureUserToken);
  const res = await db.transaction(async (tx) => {
    try {
      const reqFields = {
        id: users.id,
        azureUserId: users.azureUserId,
        name: users.name,
        isActive: users.isActive,
      };
      let res = await tx
        .select(reqFields)
        .from(users)
        .where(eq(users.azureUserId, azureUserId))
        .limit(1);

      if (res.length === 0) {
        res = await tx
          .insert(users)
          .values({ name: name, azureUserId: azureUserId, isActive: true })
          .returning(reqFields);
      } else if (res[0].isActive !== true)
        res = await tx
          .update(users)
          .set({ isActive: true, updatedAt: new Date() })
          .where(eq(users.id, res[0].id))
          .returning(reqFields);

      return [res[0], 200];
    } catch (error) {
      try {
        tx.rollback();
      } finally {
        console.error("Find or Init User Error: ", error);
        return [
          {
            message: "Something went wrong!",
            error: error,
            traceback: error instanceof Error ? error.stack : null,
          },
          400,
        ];
      }
    }
  });

  return [res, 200];
};

const validateAndGetAzureId = async (azureUserToken: string) => {
  return [azureUserToken, "Yath"]; //todo
};
