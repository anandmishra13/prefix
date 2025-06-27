import { RowData } from "@/interfaces/table";

export interface HistoryTableProps {
  search: string;
}

export interface HistoryData extends RowData {
  itemNumber: string;
  createdAt: string;
  submissionVersion: string;
  itemNumberVersion: string;
  pipelineStatus: string;
  productTypeId: string;
  userDetails: {
    name: string;
  };
}

export const STATUS_LABEL: Record<string, string> = {
  completed: "Completed",
  inProgress: "In progress",
  Failed: "Failed",
};

export interface ReqBody {
  includeFields: IncludeFields;
  paginationDataRequired: boolean;
  includeUserDetails: boolean;
  includeProductTypeDetails: boolean;
  includeLookupVersionDetails: boolean;
  orderBy: "asc" | "desc";
  sortBy: string;
  pageLimit: number;
  page: number;
  filters?: Filters;
}

export interface IncludeFields {
  orderHistories: string[];
  users: string[];
}

export interface Filters {
  globalSearch?: string;
  productTypeCode?: string;
  itemNumber?: string;
  submissionVersion?: string;
}

export interface ActionProps {
  orderIdVersion: string;
}
