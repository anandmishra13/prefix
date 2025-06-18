"use client";

import React, { useEffect, useState } from "react";
import { TableRow, TableCell, IconButton } from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { CFData } from "@/interfaces/cfco";
import {
  subTableCellStyle,
  tableCellStyle,
} from "../DynamicTable/table.styles";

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
      {/* Main row */}
      <TableRow hover>
        <TableCell sx={{ ...subTableCellStyle, width: 40 }}>
          <IconButton size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
        <TableCell sx={{ ...tableCellStyle, width: 100 }}>{row.type}</TableCell>
        <TableCell sx={{ ...tableCellStyle, width: 160 }}>{row.id}</TableCell>
        <TableCell
          sx={{
            ...tableCellStyle,
            width: 200,
          }}
        >
          {row.description}
        </TableCell>
        <TableCell sx={{ ...tableCellStyle, width: 160 }}>
          {row.parent}
        </TableCell>
        <TableCell
          sx={{
            ...tableCellStyle,
            width: 240,
          }}
        >
          {row.comment}
        </TableCell>
      </TableRow>

      {/* Collapsed children rows */}
      {open &&
        row.children.map((co) => (
          <TableRow key={co.id}>
            <TableCell sx={{ ...subTableCellStyle, width: 40 }} />
            <TableCell sx={{ ...tableCellStyle, width: 100 }}>
              {co.type}
            </TableCell>
            <TableCell sx={{ ...tableCellStyle, width: 160 }}>
              {co.id}
            </TableCell>
            <TableCell
              sx={{
                ...tableCellStyle,
                width: 200,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {co.description}
            </TableCell>
            <TableCell sx={{ ...tableCellStyle, width: 160 }}>
              {co.parent}
            </TableCell>
            <TableCell
              sx={{
                ...tableCellStyle,
                width: 240,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {co.comment}
            </TableCell>
          </TableRow>
        ))}
    </>
  );
}
