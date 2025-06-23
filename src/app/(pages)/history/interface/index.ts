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
