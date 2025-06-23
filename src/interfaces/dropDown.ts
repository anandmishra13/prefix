export interface Option {
  value: string;
  label: string;
}

export interface CustomDropdownProps {
  defaultOption: Option;
  style?: React.CSSProperties;
  width?: number;
  productTypeCode?: string;
}
