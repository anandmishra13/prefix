"use client";

import React from "react";
import Image from "next/image";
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
} from "@mui/material";
import PaginationControls from "@/components/PaginationControl";
import { DynamicTableProps } from "@/interfaces/table";
import {
  tableCellStyle,
  tableHeaderStyle,
  actionCellStyle,
} from "./table.styles";

const DynamicTable: React.FC<DynamicTableProps> = ({
  columns,
  data,
  onEdit,
  page,
  rowsPerPage,
  totalItems,
  onPageChange,
  showEditAction = true,
}) => {
  const handlePrevious = () => onPageChange(Math.max(page - 1, 0));
  const handleNext = () => {
    const maxPage = Math.ceil(totalItems / rowsPerPage) - 1;
    onPageChange(Math.min(page + 1, maxPage));
  };

  return (
    <Box>
      <Paper elevation={3}>
        <TableContainer sx={{ maxHeight: "calc(100vh - 13rem)" }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                {columns.map((col) => (
                  <TableCell key={col.id} sx={tableHeaderStyle}>
                    {col.label}
                  </TableCell>
                ))}
                {showEditAction && (
                  <TableCell sx={tableHeaderStyle}>Actions</TableCell>
                )}
              </TableRow>
            </TableHead>

            <TableBody>
              {data.map((row, index) => (
                <TableRow key={index} hover>
                  {columns.map((col) => (
                    <TableCell
                      key={col.id}
                      sx={{
                        ...tableCellStyle,
                        textAlign:
                          col.id === "submissionVersion" ? "center" : "left", // default to left if not specified
                      }}
                    >
                      {col.render
                        ? col.render(row[col.id], row)
                        : String(row[col.id] ?? "-")}
                    </TableCell>
                  ))}
                  {showEditAction && onEdit && (
                    <TableCell sx={actionCellStyle}>
                      <IconButton onClick={() => onEdit(String(row.id))}>
                        <Image
                          src="/icons/edit.svg"
                          alt="edit"
                          width={16}
                          height={16}
                        />
                      </IconButton>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <PaginationControls
          page={page}
          rowsPerPage={rowsPerPage}
          totalItems={totalItems}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      </Paper>
    </Box>
  );
};

export default DynamicTable;
