import { HistoryOrderField } from "@/interfaces/submissionhistory";

export function parseOrderHistoryFieldsFromConfig(
  dictionary: Record<string, string>,
  optionsMap: Record<string, string[]>,
  originalConfigurationString: string,
  changedMappedSection: Record<string, string>,
  changedUnmappedSection: Record<string, string>,
): HistoryOrderField[] {
  let originalConfig: Record<string, string> = {};

  try {
    originalConfig = JSON.parse(originalConfigurationString);
  } catch (e) {
    console.error("Invalid configuration string", e);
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

  return combinedChanges.map(({ key: cfKey, value: coCode, source }) => {
    const label = dictionary[cfKey] || cfKey;

    const originalCO = originalConfig[cfKey];
    const original = dictionary[originalCO] || originalCO || "--";

    const rawOptions = optionsMap[cfKey] || [];

    let options = rawOptions.map((opt) => ({
      value: opt,
      label: dictionary[opt] || opt,
    }));

    if (coCode && !rawOptions.includes(coCode)) {
      options = [
        { value: coCode, label: dictionary[coCode] || coCode },
        ...options,
      ];
    }

    return {
      key: cfKey,
      label,
      original,
      value: coCode,
      options,
      disabled: rawOptions.length === 0,
      source,
    };
  });
}
