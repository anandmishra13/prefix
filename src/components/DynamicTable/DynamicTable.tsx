"use client";

import React, { JSX, useRef, useEffect, useCallback } from "react";
import {
  Box,
  IconButton,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import {
  DynamicTableProps,
  RowData,
  ColumnDefinition,
} from "@/interfaces/table";
import {
  tableCellStyle,
  tableHeaderStyle,
  actionCellStyle,
  paperStyle,
} from "@/components/DynamicTable/table.styles";
import Icon from "@/components/IconConfig";
import EllipsedCell from "@/components/EllipsedCell";

interface MemoizedTableRowProps<T extends RowData> {
  row: T;
  columns: ColumnDefinition<T>[];
  onEdit?: (id: string) => void;
  showEditAction: boolean;
}

function TableRowComponent<T extends RowData>({
  row,
  columns,
  onEdit,
  showEditAction,
}: MemoizedTableRowProps<T>) {
  return (
    <TableRow hover>
      {columns.map((col) => (
        <TableCell
          key={col.id}
          sx={{
            ...tableCellStyle,
            ...(col.maxWidth
              ? { maxWidth: col.maxWidth, width: col.maxWidth }
              : {}),
          }}
          style={col.style}
          align={col.align as "left" | "center" | "right"}
        >
          {col.render ? (
            col.render(row[col.id], row)
          ) : (
            <EllipsedCell title={String(row[col.id] ?? "-")}>
              {String(row[col.id] ?? "-")}
            </EllipsedCell>
          )}
        </TableCell>
      ))}
      {showEditAction && onEdit && (
        <TableCell sx={actionCellStyle}>
          <Box display="flex" justifyContent="center" alignItems="center">
            <IconButton onClick={() => onEdit(String(row.id))}>
              <Icon name="edit" size={16} />
            </IconButton>
          </Box>
        </TableCell>
      )}
    </TableRow>
  );
}

const MemoizedTableRow = React.memo(
  TableRowComponent,
) as typeof TableRowComponent;

interface DynamicTablePropsWithInfinite<T>
  extends Omit<
    DynamicTableProps<T>,
    "page" | "rowsPerPage" | "totalItems" | "onPageChange"
  > {
  onLoadMore?: () => void;
  hasMore?: boolean;
  loadingMore?: boolean;
}

const DynamicTable = <T extends RowData>({
  columns,
  data,
  onEdit,
  showEditAction = true,
  loading,
  sortBy,
  sortOrder,
  onSortChange,
  onLoadMore,
  hasMore = false,
  loadingMore = false,
}: DynamicTablePropsWithInfinite<T>) => {
  //const observer = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLTableRowElement | null>(null);
  const tableContainerRef = useRef<HTMLDivElement | null>(null);

  // const handleObserver = useCallback(
  //   (entries: IntersectionObserverEntry[]) => {
  //     const target = entries[0];
  //     if (target.isIntersecting && hasMore && !loadingMore && onLoadMore) {
  //       onLoadMore();
  //     }
  //   },
  //   [hasMore, loadingMore, onLoadMore],
  // );

  // useEffect(() => {
  //   if (loadMoreRef.current && onLoadMore) {
  //     if (observer.current) observer.current.disconnect();
  //     observer.current = new IntersectionObserver(handleObserver, {
  //       root: tableContainerRef.current,
  //       threshold: 1.0,
  //       rootMargin: "10px",
  //     });
  //     observer.current.observe(loadMoreRef.current);
  //   }
  //   return () => observer.current?.disconnect();
  // }, [data, handleObserver, onLoadMore]);
useEffect(() => {
  const container = tableContainerRef.current;
  if (!container || !onLoadMore) return;

  const handleScroll = () => {
    const nearBottom =
      container.scrollTop + container.clientHeight >= container.scrollHeight - 100;

    if (nearBottom && hasMore && !loadingMore) {
      onLoadMore();
    }
  };

  container.addEventListener("scroll", handleScroll);

  return () => container.removeEventListener("scroll", handleScroll);
}, [hasMore, loadingMore, onLoadMore]);

  return (
    <Box className="dynamic-table-wrapper" sx={{ width: "100%", overflowX:"scroll"}}>
      <Paper elevation={0} sx={paperStyle}>
        <TableContainer
          ref={tableContainerRef}
          sx={{
            maxHeight: "80vh", // Enables vertical scroll
            overflowX: "scroll",
            overflowY: "auto",
            position: "relative",
          }}
        >
          <Table
            stickyHeader
            sx={{ minWidth: 1200, width: "max-content", tableLayout: "fixed" }}
          >
            <TableHead>
              <TableRow>
                {columns.map((col) => {
                  const isActive = sortBy === col.sortByName;
                  return (
                    <TableCell
                      key={col.id}
                      sx={{
                        ...tableHeaderStyle,
                        whiteSpace: "normal",
                        wordBreak: "break-word",
                        overflowWrap: "break-word",
                        fontWeight: "bold",
                        ...(col.maxWidth
                          ? { maxWidth: col.maxWidth, width: col.maxWidth }
                          : {}),
                      }}
                      style={col.style}
                      sortDirection={isActive ? sortOrder : false}
                      align={
                        col.align as "left" | "center" | "right" | undefined
                      }
                      onClick={
                        col.sortable
                          ? () => onSortChange?.(col.sortByName as string)
                          : undefined
                      }
                    >
                      {col.sortable ? (
                        <TableSortLabel
                          active={isActive}
                          direction={isActive ? sortOrder : "asc"}
                        >
                          {col.label}
                        </TableSortLabel>
                      ) : (
                        col.label
                      )}
                    </TableCell>
                  );
                })}
                {showEditAction && (
                  <TableCell
                    sx={{
                      ...tableHeaderStyle,
                      width: "100px",
                      textAlign: "center",
                      fontWeight: "500",
                    }}
                  >
                    Actions
                  </TableCell>
                )}
              </TableRow>
            </TableHead>
            {loading ? (
              <TableBody>
                {[...Array(15)].map((_, index) => (
                  <TableRow key={index}>
                    <TableCell
                      colSpan={
                        columns.length == 5
                          ? columns.length + 1
                          : columns.length
                      }
                    >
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
                  <MemoizedTableRow
                    key={row.id ? String(row.id) : String(index)}
                    row={row}
                    columns={columns}
                    onEdit={onEdit}
                    showEditAction={showEditAction}
                  />
                ))}
                {onLoadMore &&
                  loadingMore &&
                  data.length > 0 &&
                  [...Array(4)].map((_, idx) => (
                    <TableRow key={`loading-more-skeleton-${idx}`}>
                      <TableCell
                        colSpan={columns.length + (showEditAction ? 1 : 0)}
                      >
                        <Skeleton
                          variant="rectangular"
                          height="1.3rem"
                          sx={{ borderRadius: "0.5rem", my: 1 }}
                          animation="wave"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                {onLoadMore && (
                  <TableRow ref={loadMoreRef}>
                    <TableCell
                      colSpan={columns.length + (showEditAction ? 1 : 0)}
                      sx={{ height: 40, p: 0 }}
                    >
                      <div style={{ height: 1 }} />
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            )}
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default DynamicTable as <T extends RowData>(
  props: DynamicTablePropsWithInfinite<T>,
) => JSX.Element;
