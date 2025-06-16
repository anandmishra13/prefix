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

interface CFRowProps {
  row: CFData;
  forceOpen?: boolean;
}

export default function CFRow({ row, forceOpen }: CFRowProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof forceOpen === "boolean") {
      setOpen(forceOpen);
    }
  }, [forceOpen]);

  return (
    <>
      <TableRow hover className="cfco-row">
        <TableCell sx={tableCellStyle}>
          <IconButton
            size="small"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="expand row"
            aria-expanded={open}
          >
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
        <TableCell sx={tableCellStyle}>{row.type}</TableCell>
        <TableCell sx={tableCellStyle}>{row.id}</TableCell>
        <TableCell sx={tableCellStyle}>{row.description}</TableCell>
        <TableCell sx={tableCellStyle}>{row.parent}</TableCell>
        <TableCell sx={tableCellStyle}>{row.comment}</TableCell>
      </TableRow>

      <TableRow className="cfco-row-collapse">
        <TableCell colSpan={6} sx={{ padding: 0 }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box className="cfco-collapse-box">
              <Typography variant="subtitle2" className="cfco-collapse-title">
                CO Mappings
              </Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Identifier</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Comment</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.children.map((child) => (
                    <TableRow key={child.id}>
                      <TableCell>{child.id}</TableCell>
                      <TableCell>{child.description}</TableCell>
                      <TableCell>{child.comment}</TableCell>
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
