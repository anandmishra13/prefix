import { SxProps, Theme } from "@mui/material";

export const tableHeaderStyle: SxProps<Theme> = {
  padding: "12px",
  px: 2,
  fontWeight: 600,
  backgroundColor: "#f5f5f5",
};

export const tableCellStyle: SxProps<Theme> = {
  padding: "9px",
  px: 2,
  fontSize: "0.85rem",
  verticalAlign: "middle",
};

export const actionCellStyle: SxProps<Theme> = {
  padding: "5px",
  display: "flex",
  justifyContent: "center",
};
