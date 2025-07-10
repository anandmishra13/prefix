"use client";

import React, { useEffect, useState } from "react";
import { TableRow, TableCell, IconButton, Tooltip } from "@mui/material";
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
          <Tooltip title={row.id} arrow>
            <span>{row.id}</span>
          </Tooltip>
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
          <Tooltip title={row.description || ""} arrow>
            <span>{row.description}</span>
          </Tooltip>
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
          <Tooltip title={row.parent || ""} arrow>
            <span>{row.parent}</span>
          </Tooltip>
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
          <Tooltip title={row.comment || ""} arrow>
            <span>{row.comment}</span>
          </Tooltip>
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
              <Tooltip title={co.id} arrow>
                <span>{co.id}</span>
              </Tooltip>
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
              <Tooltip title={co.description || ""} arrow>
                <span>{co.description}</span>
              </Tooltip>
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
              <Tooltip title={co.parent || ""} arrow>
                <span>{co.parent}</span>
              </Tooltip>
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
              <Tooltip title={co.comment || ""} arrow>
                <span>{co.comment}</span>
              </Tooltip>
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
              <Tooltip title={co.comment || ""} arrow>
                <span>{co.comment}</span>
              </Tooltip>
            </TableCell>
          </TableRow>
        ))}
    </>
  );
}
