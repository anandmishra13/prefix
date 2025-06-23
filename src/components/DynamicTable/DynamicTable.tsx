"use client";

import React from "react";
import {
  Box,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Skeleton,
} from "@mui/material";
import PaginationControls from "@/components/PaginationControl";
import { DynamicTableProps } from "@/interfaces/table";
import {
  tableCellStyle,
  tableHeaderStyle,
  actionCellStyle,
  tableContainerStyle,
  tableRowHoverStyle,
  paperStyle,
} from "./table.styles";
import Icon from "../IconConfig";

const DynamicTable: React.FC<DynamicTableProps> = ({
  columns,
  data,
  onEdit,
  page,
  rowsPerPage,
  totalItems,
  onPageChange,
  showEditAction = true,
  loading,
}) => {
  const handlePrevious = () => onPageChange(Math.max(page - 1, 0));
  const handleNext = () => {
    const maxPage = Math.ceil(totalItems / rowsPerPage) - 1;
    onPageChange(Math.min(page + 1, maxPage));
  };

  return (
    <Box
      className="dynamic-table-wrapper"
      sx={{ width: "100%", overflowX: "auto" }}
    >
      <Paper elevation={0} sx={paperStyle}>
        <TableContainer sx={tableContainerStyle}>
          <Table
            stickyHeader
            sx={{ minWidth: 800, width: "100%", tableLayout: "fixed" }}
          >
            <TableHead>
              <TableRow>
                {columns.map((col) => (
                  <TableCell key={col.id} sx={tableHeaderStyle}>
                    {col.label}
                  </TableCell>
                ))}
                {showEditAction && (
                  <TableCell
                    sx={{
                      ...tableHeaderStyle,
                      width: "100px",
                      textAlign: "center",
                    }}
                  >
                    Actions
                  </TableCell>
                )}
              </TableRow>
            </TableHead>
            {loading ? (
              <TableBody>
                {[...Array(10)].map((_, index) => (
                  <TableRow key={index}>
                    <TableCell colSpan={columns.length}>
                      <Skeleton
                        variant="rectangular"
                        height="1.4rem"
                        sx={{ borderRadius: "0.5rem" }}
                        animation="wave"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            ) : data.length === 0 ? (
              <TableBody>
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    No data found
                  </TableCell>
                </TableRow>
              </TableBody>
            ) : (
              <TableBody>
                {data.map((row, index) => (
                  <TableRow key={index} hover sx={tableRowHoverStyle}>
                    {columns.map((col) => (
                      <TableCell key={col.id} sx={tableCellStyle}>
                        {col.render
                          ? col.render(row[col.id], row)
                          : String(row[col.id] ?? "-")}
                      </TableCell>
                    ))}
                    {showEditAction && onEdit && (
                      <TableCell sx={actionCellStyle}>
                        <Box
                          display="flex"
                          justifyContent="center"
                          alignItems="center"
                        >
                          <IconButton onClick={() => onEdit(String(row.id))}>
                            <Icon name="edit" size={16} />
                          </IconButton>
                        </Box>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            )}
          </Table>
        </TableContainer>

        {!loading && data.length > 0 ? (
          <PaginationControls
            page={page}
            rowsPerPage={rowsPerPage}
            totalItems={totalItems}
            onPrevious={handlePrevious}
            onNext={handleNext}
          />
        ) : (
          ""
        )}
      </Paper>
    </Box>
  );
};

export default DynamicTable;
