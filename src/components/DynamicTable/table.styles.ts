import { SxProps, Theme } from "@mui/material";

export const tablePaperStyle: SxProps<Theme> = {
  border: "1px solid #e4e7ec",
  borderRadius: "0.5rem",
  boxShadow: "none",
  backgroundColor: "#fff",
};

export const tableHeaderStyle: SxProps<Theme> = {
  padding: "12px 16px",
  fontWeight: 500,
  fontSize: "14px",
  color: "#2B2F37", // darker text for header
  backgroundColor: "#F9FAFB",
  borderBottom: "1px solid #EAECF0",
  whiteSpace: "nowrap",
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
  padding: "6px 12px", // Reduced from 12px
  textAlign: "center",
  borderBottom: "1px solid #EAECF0",
  lineHeight: 1,
  display: "flex",
  justifyContent: "center",
};

export const tableRowHoverStyle: SxProps<Theme> = {
   "&:hover td": {
    backgroundColor: "#F9FAFB" ,
    cursor: "pointer",
  },
};

export const paperStyle: SxProps<Theme> = {
  border: "1px solid #EAECF0",
  overflow: "hidden",
  backgroundColor: "#FFFFFF",
};

export const tableContainerStyle: SxProps<Theme> = {
  maxHeight: "calc(100vh - 10rem)",
};
