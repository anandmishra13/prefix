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
  includeFields: {
    orderHistories: string[];
    users: string[];
  };
  paginationDataRequired: boolean;
  includeUserDetails: boolean;
  includeProductTypeDetails: boolean;
  includeLookupVersionDetails: boolean;
  orderBy: "asc" | "desc";
  sortBy: string;
  pageLimit: number;
  page: number;
  filters?: {
    globalSearch?: string;
    productTypeCode?: string;
  };
}
