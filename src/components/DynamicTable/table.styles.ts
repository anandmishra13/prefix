import { SxProps, Theme } from "@mui/material";

export const tableHeaderStyle: SxProps<Theme> = {
  // padding: "12px",
  px: 2,
  fontWeight: 600,
  backgroundColor: "#f5f5f5",
};

export const tableCellStyle: SxProps<Theme> = {
  px: 2,
  fontSize: "0.85rem",
  verticalAlign: "middle",
  width: 200,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

export const subTableCellStyle: SxProps<Theme> = {
  px: 2,
  fontSize: "0.85rem",
  verticalAlign: "middle",
  width: 200,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

export const actionCellStyle: SxProps<Theme> = {
  display: "flex",
  justifyContent: "center",
};
