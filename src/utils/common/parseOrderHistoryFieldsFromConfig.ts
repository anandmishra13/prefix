import { HistoryOrderField } from "@/interfaces/submissionhistory";

export function parseOrderHistoryFieldsFromConfig(
  dictionary: Record<string, string>,
  optionsMap: Record<string, string[]>,
  encodedOrderDataConfigString: string,
  changedMappedSection: Record<string, string>,
  changedUnmappedSection: Record<string, string>,
): HistoryOrderField[] {
  let originalConfig: Record<string, string> = {};
  try {
    originalConfig = JSON.parse(encodedOrderDataConfigString);
  } catch (e) {
    console.error("Invalid encodedOrderData.configurationString", e);
    return [];
  }

  const combinedChanges: {
    key: string;
    value: string;
    source: "mapped" | "unmapped";
  }[] = [
    ...Object.entries(changedMappedSection).map(([key, value]) => ({
      key,
      value,
      source: "mapped" as const,
    })),
    ...Object.entries(changedUnmappedSection).map(([key, value]) => ({
      key,
      value,
      source: "unmapped" as const,
    })),
  ];

  return combinedChanges.map(({ key: cfKey, value: newCoCode, source }) => {
    const hasValidCF = !!dictionary[cfKey];
    const originalCoCode = originalConfig[cfKey];
    const hasValidOriginalCO = !!dictionary[originalCoCode];

    const label = hasValidCF ? dictionary[cfKey] : cfKey;
    const original = hasValidOriginalCO
      ? dictionary[originalCoCode]
      : originalCoCode || "--";
    const value = newCoCode;

    const rawOptions = optionsMap[cfKey] || [];

    let options = rawOptions.map((opt) => ({
      value: opt,
      label: dictionary[opt] || opt,
    }));

    if (newCoCode && !rawOptions.includes(newCoCode)) {
      options = [
        { value: newCoCode, label: dictionary[newCoCode] || newCoCode },
        ...options,
      ];
    }

    if (!hasValidCF) {
      return {
        key: cfKey,
        label: cfKey,
        original: originalCoCode || "--",
        value: newCoCode,
        options: [{ value: newCoCode, label: newCoCode }],
        disabled: true,
        source: "unmapped",
      };
    }

    return {
      key: cfKey,
      label,
      original,
      value,
      options,
      disabled: rawOptions.length === 0,
      source,
    };
  });
}
