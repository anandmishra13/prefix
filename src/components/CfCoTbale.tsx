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
import PaginationControls from "./PaginationControl";
import cfcoData from "@/dummy_data/cfco.json";

interface CFData {
  id: string;
  type: string;
  description: string;
  parent: string;
  comment: string;
  children: {
    id: string;
    description: string;
    comment: string;
  }[];
}

interface HeadCell {
  id: keyof CFData;
  label: string;
}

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
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;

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
      <TableContainer sx={{ height: "calc(100vh - 13rem)" }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell />
              {headCells.map((headCell) => (
                <TableCell sx={{ padding: "12px" }} key={headCell.id}>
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
            {sortedData
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => (
                <Row key={row.id} row={row} />
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      <PaginationControls
        page={page}
        rowsPerPage={rowsPerPage}
        totalItems={sampleData.length}
        onPrevious={() => setPage((prev) => Math.max(prev - 1, 0))}
        onNext={() =>
          setPage((prev) =>
            (prev + 1) * rowsPerPage < sampleData.length ? prev + 1 : prev,
          )
        }
      />
    </Paper>
  );
}
