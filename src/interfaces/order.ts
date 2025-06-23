export type FieldItem = {
  label: string;
  key: string;
  original?: string;
  submitted?: string;
  visibleIn?: string;
};

export interface Props {
  productDetails: FieldItem[];
  mode: string;
}
