"use client";

import React, { useState, useMemo } from "react";
import {
  Paper,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableSortLabel,
  TableBody,
  IconButton,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { CFData, HeadCell } from "@/interfaces/cfco";
import { sortBy } from "@/utils/app/table/sorting";
import CFRow from "./cfco/CFRow";
import {
  tableHeaderStyle,
  tablePaperStyle,
  tableContainerStyle,
} from "./DynamicTable/table.styles";

const headCells: HeadCell[] = [
  { id: "type", label: "Type" },
  { id: "id", label: "Identifier" },
  { id: "description", label: "Description" },
  { id: "parent", label: "Parent" },
  { id: "comment", label: "Comment" },
];

interface CFCOExpandableTableProps {
  data: CFData[];
  error?: string | null;
}

const CFCOExpandableTable: React.FC<CFCOExpandableTableProps> = ({
  data,
  error,
}) => {
  const [orderBy, setOrderBy] = useState<keyof CFData>("id");
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [allExpanded, setAllExpanded] = useState(false);

  const handleSort = (property: keyof CFData) => {
    setOrder((prev) =>
      orderBy === property && prev === "asc" ? "desc" : "asc",
    );
    setOrderBy(property);
  };

  const sortedData = useMemo(
    () => sortBy(data, orderBy, order),
    [data, orderBy, order],
  );

  return (
    <Paper elevation={0} sx={tablePaperStyle}>
      <TableContainer
        sx={{
          ...tableContainerStyle,
          width: "100%",
          overflowX: "auto",
          maxHeight: "calc(100vh - 9rem)",
        }}
      >
        <Table stickyHeader sx={{ width: "100%" }}>
          <TableHead>
            <TableRow>
              <TableCell sx={tableHeaderStyle}>
                <IconButton
                  size="small"
                  onClick={() => setAllExpanded((prev) => !prev)}
                >
                  {allExpanded ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                </IconButton>
              </TableCell>
              {headCells.map((headCell) => (
                <TableCell key={headCell.id} sx={tableHeaderStyle}>
                  <TableSortLabel
                    active={orderBy === headCell.id}
                    direction={orderBy === headCell.id ? order : "asc"}
                    onClick={() => handleSort(headCell.id)}
                  >
                    {headCell.label}
                  </TableSortLabel>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {error ? (
              <TableRow>
                <TableCell
                  colSpan={headCells.length + 1}
                  align="center"
                  style={{ color: "red" }}
                >
                  {error}
                </TableCell>
              </TableRow>
            ) : (
              sortedData.map((row) => (
                <CFRow key={row.id} row={row} forceOpen={allExpanded} />
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default CFCOExpandableTable;
