"use client";

import React, { useEffect, useState } from "react";
import {
  TableRow,
  TableCell,
  IconButton,
  Collapse,
  Box,
  Typography,
  Table,
  TableHead,
  TableBody,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { CFData } from "@/interfaces/cfco";
import { tableCellStyle } from "../DynamicTable/table.styles";

export default function CFRow({
  row,
  forceOpen,
}: {
  row: CFData;
  forceOpen?: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof forceOpen === "boolean") {
      setOpen(forceOpen);
    }
  }, [forceOpen]);

  return (
    <>
      <TableRow hover>
        <TableCell sx={tableCellStyle}>
          <IconButton size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
        <TableCell sx={tableCellStyle}>{row.type}</TableCell>
        <TableCell sx={tableCellStyle}>{row.id}</TableCell>
        <TableCell sx={tableCellStyle}>{row.description}</TableCell>
        <TableCell sx={tableCellStyle}>{row.parent}</TableCell>
        <TableCell sx={tableCellStyle}>{row.comment}</TableCell>
      </TableRow>

      <TableRow>
        <TableCell colSpan={6} sx={{ padding: 0 }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="subtitle2">CO Mappings</Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Identifier</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Comment</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.children.map((co) => (
                    <TableRow key={co.id}>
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
