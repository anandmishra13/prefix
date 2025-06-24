import { CFData } from "@/interfaces/cfco";

const safe = (val: unknown) =>
  val === undefined || val === null || val === "" ? "--" : val;

export function populateCfcoData(
  apiList: Array<Record<string, unknown>>,
): CFData[] {
  return apiList
    .filter(
      (item) =>
        item.type === "CF" ||
        (typeof item.identifier === "string" &&
          item.identifier.startsWith("XPL_CF")),
    )
    .map((cf: Record<string, unknown>) => {
      const children = Array.isArray(cf.availableIdentifiers)
        ? (cf.availableIdentifiers as Array<Record<string, unknown>>).map(
            (co: Record<string, unknown>) => ({
              id: String(safe(co.identifier)),
              type: "CO",
              description: String(safe(co.description)),
              parent: String(safe(cf.identifier)),
              comment: String(
                safe(co.comment_1) !== "--"
                  ? safe(co.comment_1)
                  : safe(co.comment1) !== "--"
                    ? safe(co.comment1)
                    : safe(co.comment_2) !== "--"
                      ? safe(co.comment_2)
                      : safe(co.comment2),
              ),
            }),
          )
        : [];
      return {
        id: String(safe(cf.identifier || cf.id)),
        type: String(safe(cf.type)) !== "--" ? String(safe(cf.type)) : "CF",
        description: String(safe(cf.description)),
        parent: String(safe(cf.parent)),
        comment: String(
          safe(cf.comment1) !== "--"
            ? safe(cf.comment1)
            : safe(cf.comment_1) !== "--"
              ? safe(cf.comment_1)
              : safe(cf.comment2) !== "--"
                ? safe(cf.comment2)
                : safe(cf.comment_2),
        ),
        children: children ?? [],
      };
    });
}
