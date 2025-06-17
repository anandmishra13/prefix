export type RowData = Record<string, unknown>;

export interface ColumnDefinition {
  id: string;
  label: string;
  align?: string;
  render?: (value: unknown, row: RowData) => React.ReactNode;
}

export interface DynamicTableProps {
  columns: ColumnDefinition[];
  data: RowData[];
  onEdit?: (id: string) => void;
  page: number;
  rowsPerPage: number;
  totalItems: number;
  onPageChange: (newPage: number) => void;
  showEditAction?: boolean;
}
