// components/historyColumns.tsx
import { ColumnDefinition } from "@/interfaces/table";
import Chip from "@mui/material/Chip";
import Image from "next/image";
import { Box } from "@mui/material";

export const historyColumns: ColumnDefinition[] = [
  {
    id: "orderIdVersion",
    label: "Order ID (Version)",
    render: (value) =>
      value !== undefined && value !== null ? String(value) : "-",
  },
  {
    id: "name",
    label: "Name",
  },
  {
    id: "updatedBy",
    label: "Updated By",
  },
  {
    id: "status",
    label: "Status",
    render: (value) => (
      <Chip
        label={String(value ?? "-")}
        size="small"
        sx={{
          backgroundColor: value === "Failed" ? "#FEE4E2" : "#ECFDF3",
          color: value === "Failed" ? "#D92D20" : "#027A48",
          fontWeight: 500,
          fontSize: "0.7rem",
        }}
      />
    ),
  },
  {
    id: "lastSubmitted",
    label: "Last Submitted",
  },
  {
    id: "submissionVersion",
    label: "Submission Version",
  },
  {
    id: "actions",
    label: "Action",
    render: (_, row) => (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        gap={1}
        height="100%"
      >
        <Image
          src="/icons/clone.svg"
          alt="clone"
          width={16}
          height={16}
          style={{ cursor: "pointer" }}
          onClick={() => alert("Clone " + row.orderIdVersion)}
        />
        <Image
          src="/icons/view.svg"
          alt="view"
          width={16}
          height={16}
          style={{ cursor: "pointer" }}
          onClick={() => alert("View " + row.orderIdVersion)}
        />
      </Box>
    ),
  },
];
