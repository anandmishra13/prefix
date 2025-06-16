import { SxProps, Theme } from "@mui/material";

export const tableHeaderStyle: SxProps<Theme> = {
  padding: "12px",
  px: 2,
  fontWeight: 600,
  fontSize: "0.875rem",
  color: "#475467", // $color-text-tertiary
  backgroundColor: "#f9fafb", // $color-bg-active
  borderBottom: "1px solid #e4e7ec", // $color-border-secondary
  lineHeight: "1.5rem",
  whiteSpace: "nowrap",
};

export const tableCellStyle: SxProps<Theme> = {
  padding: "9px",
  px: 2,
  fontSize: "0.875rem", // matches $text-sm
  color: "#475467", // $color-text-tertiary
  verticalAlign: "middle",
  borderBottom: "1px solid #e4e7ec", // $color-border-secondary
  lineHeight: "1.5rem",
};

export const actionCellStyle: SxProps<Theme> = {
  padding: "5px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  borderBottom: "1px solid #e4e7ec",
};
export const paperStyle = {
  border: "1.5px solid #e4e7ec",
  borderRadius: "0.5rem",
  overflow: "hidden",
  backgroundColor: "#ffffff",
};

export const tableContainerStyle = {
  maxHeight: "calc(100vh - 13rem)",
};

export const tableRowHoverStyle = {
  "&:hover": {
    backgroundColor: "#f9fafb",
    cursor: "pointer",
  },
};
export const tablePaperStyle = {
  border: "1px solid #e4e7ec",
  borderRadius: "0.5rem",
  boxShadow: "none",
  backgroundColor: "#fff",
};


