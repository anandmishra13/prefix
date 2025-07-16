import { FieldItem } from "@/interfaces/editProduct";
import {
  OptionsMap,
  ConfigurationString,
  Dictionary,
} from "@/interfaces/productType";

export function parseOrderFieldsFromConfig(
  dictionary: Dictionary,
  optionsMap: OptionsMap,
  configurationString: ConfigurationString,
): FieldItem[] {
  let config: Record<string, string> = {};
  try {
    config = JSON.parse(configurationString);
  } catch (e) {
    console.error("Invalid configuration string", e);
    return [];
  }

  return Object.entries(config).map(([cfKey, coCode]) => {
    const hasValidCF = !!dictionary[cfKey];
    const hasValidCO = !!dictionary[coCode];

    if (!hasValidCF) {
      return {
        key: cfKey,
        label: cfKey,
        original: coCode,
        value: coCode,
        options: [{ value: coCode, label: coCode }],
        disabled: true,
        source: "unmapped",
      };
    }

    const label = dictionary[cfKey];
    const original = hasValidCO ? dictionary[coCode] : coCode;
    const value = coCode;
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
      value,
      options,
      disabled: rawOptions.length === 0,
      source: "mapped",
    };
  });
}
