export interface Option {
  value: string;
  label: string;
}

export interface CustomDropdownProps {
  defaultOption: string;
  allOptions: Option[];
  style?: React.CSSProperties;
  width?: number | string;
}
