export async function fetchCfcoEntries(
  productTypeId?: string,
  lookupVersionId?: string,
) {
  const API_URL = "/api/lookup_entries/list";

  // Building filters and getLatestVersionData based on input
  const isProductTypeBased = Boolean(productTypeId) && !lookupVersionId;
  const filters: Record<string, string> = isProductTypeBased
    ? { productTypeId: productTypeId! }
    : lookupVersionId
      ? { lookupVersionId }
      : {};

  const requestData = {
    filters,
    includeFields: {
      lookupVersions: ["versionName", "id"],
      availableIdentifiers: [
        "id",
        "identifier",
        "lookupVersionId",
        "description",
        "comment",
        "parent",
      ],
      lookupEntries: [
        "id",
        "identifier",
        "lookupVersionId",
        "description",
        "comment",
        "parent",
      ],
    },
    orderBy: "asc",
    sortBy: "identifier",
    pageLimit: 100,
    page: 1,
    getLatestVersionData: isProductTypeBased,
  };
  const encodedData = encodeURIComponent(JSON.stringify(requestData));
  const url = `${API_URL}?data=${encodedData}`;
  try {
    const res = await fetch(url);
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to fetch CF-CO data: ${res.status} ${errorText}`);
    }
    const json = await res.json();
    return json.list || [];
  } catch (err) {
    throw err;
  }
}
