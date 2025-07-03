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
    const label = dictionary[cfKey] || cfKey;
    const hasValidCO = !!dictionary[coCode];
    const original = hasValidCO ? dictionary[coCode] : coCode;

    const rawOptions = optionsMap[cfKey] || [];
    const options = rawOptions.map((opt) => ({
      value: opt,
      label: dictionary[opt] || opt,
    }));

    const coInOptions = rawOptions.includes(coCode);
    const fallbackOption = !coInOptions
      ? [{ value: coCode, label: coCode }]
      : options;

    return {
      key: cfKey,
      label,
      original,
      value: coCode,
      options: fallbackOption,
      disabled: !coInOptions,
    };
  });
}
