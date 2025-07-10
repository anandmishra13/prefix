"use client";

import React, { useEffect, useState } from "react";
import { TableRow, TableCell, IconButton } from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { CFData } from "@/interfaces/cfco";
import {
  subTableCellStyle,
  tableCellStyle,
} from "../DynamicTable/table.styles";
import EllipsisTooltip from "@/components/EllipsisTooltip";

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
      <TableRow hover sx={{ height: 36 }}>
        <TableCell sx={{ ...subTableCellStyle, width: 40 }}>
          <IconButton
            size="small"
            onClick={() => setOpen(!open)}
            sx={{ marginLeft: "7.5px" }}
          >
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>

        <TableCell
          sx={{
            ...tableCellStyle,
            width: 160,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: 180,
          }}
        >
          <span>{row.id}</span>
        </TableCell>

        <TableCell
          sx={{
            ...tableCellStyle,
            width: 200,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: 220,
          }}
        >
          <EllipsisTooltip title={row.description}>
            <span>{row.description}</span>
          </EllipsisTooltip>
        </TableCell>

        <TableCell
          sx={{
            ...tableCellStyle,
            width: 160,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: 180,
          }}
        >
          <span>{row.parent}</span>
        </TableCell>

        <TableCell
          sx={{
            ...tableCellStyle,
            width: 240,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: 260,
          }}
        >
          <span>{row.comment}</span>
        </TableCell>
      </TableRow>

      {/* Collapsed children rows */}
      {open &&
        row.children.map((co) => (
          <TableRow key={co.id} sx={{ height: 36 }}>
            <TableCell sx={{ ...subTableCellStyle, width: 40 }} />
            <TableCell
              sx={{
                ...subTableCellStyle,
                width: 100,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: 120,
              }}
            >
              <span>{co.id}</span>
            </TableCell>
            <TableCell
              sx={{
                ...tableCellStyle,
                width: 160,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: 180,
              }}
            >
              <EllipsisTooltip title={row.description}>
                <span>{co.description}</span>
              </EllipsisTooltip>
            </TableCell>

            <TableCell
              sx={{
                ...tableCellStyle,
                width: 200,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: 220,
              }}
            >
              <span>{co.parent}</span>
            </TableCell>

            <TableCell
              sx={{
                ...tableCellStyle,
                width: 160,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: 180,
              }}
            >
              <span>{co.comment}</span>
            </TableCell>

            <TableCell
              sx={{
                ...tableCellStyle,
                width: 240,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: 260,
              }}
            >
              <span>{co.comment}</span>
            </TableCell>
          </TableRow>
        ))}
    </>
  );
}
