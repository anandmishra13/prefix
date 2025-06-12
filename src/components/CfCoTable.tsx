import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Collapse,
  IconButton,
  Box,
  Typography,
  TableSortLabel,
} from "@mui/material";
import {
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
} from "@mui/icons-material";
import cfcoData from "@/dummy_data/cfco.json";
import { CFData, HeadCell } from "@/interfaces/cfco";

const headCells: HeadCell[] = [
  { id: "type", label: "Type" },
  { id: "id", label: "Identifier" },
  { id: "description", label: "Description" },
  { id: "parent", label: "Parent" },
  { id: "comment", label: "Comment" },
];

const sampleData: CFData[] = cfcoData;

function Row({ row }: { row: CFData }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <TableRow hover>
        <TableCell sx={{ padding: "5px" }}>
          <IconButton size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell sx={{ padding: "5px" }}>{row.type}</TableCell>
        <TableCell sx={{ padding: "5px" }}>{row.id}</TableCell>
        <TableCell sx={{ padding: "5px" }}>{row.description}</TableCell>
        <TableCell sx={{ padding: "5px" }}>{row.parent}</TableCell>
        <TableCell sx={{ padding: "5px" }}>{row.comment}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell
          sx={{ padding: "5px" }}
          colSpan={6}
          style={{ paddingBottom: 0, paddingTop: 0 }}
        >
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                CO Mappings
              </Typography>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Identifier</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Comment</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.children.map((co) => (
                    <TableRow
                      key={co.id}
                      hover
                      sx={{ backgroundColor: open ? "#f9f9f9" : "inherit" }}
                    >
                      <TableCell>{co.id}</TableCell>
                      <TableCell>{co.description}</TableCell>
                      <TableCell>{co.comment}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

export default function CFCOExpandableTable() {
  const [orderBy, setOrderBy] = useState<keyof CFData>("id");
  const [order, setOrder] = useState<"asc" | "desc">("asc");

  const handleRequestSort = (property: keyof CFData) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const sortedData = sampleData.slice().sort((a, b) => {
    const aVal = a[orderBy] as string;
    const bVal = b[orderBy] as string;
    return order === "asc"
      ? aVal.localeCompare(bVal)
      : bVal.localeCompare(aVal);
  });

  return (
    <Paper elevation={3}>
      <TableContainer sx={{ height: "calc(100vh - 9.5rem)" }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell />
              {headCells.map((headCell) => (
                <TableCell
                  sx={{ padding: "12px", px: "5px" }}
                  key={headCell.id}
                >
                  <TableSortLabel
                    active={orderBy === headCell.id}
                    direction={orderBy === headCell.id ? order : "asc"}
                    onClick={() => handleRequestSort(headCell.id)}
                  >
                    {headCell.label}
                  </TableSortLabel>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedData.map((row) => (
              <Row key={row.id} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
