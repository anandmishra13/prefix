export type FieldItem = {
  label: string;
  key: string;
  original?: string;
  submitted?: string | number;
  visibleIn?: string;
  itemNumber?: string;
};

export interface Props {
  productDetails: FieldItem[];
  mode: string;
  itemNumber?: number | string;
}
