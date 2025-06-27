"use client";

import React, { useEffect, useState, useMemo } from "react";
import { historyColumns } from "@/app/(pages)/history/components/HistoryColumn";
import DynamicTable from "@/components/DynamicTable/DynamicTable";
import { Filters, HistoryData, HistoryTableProps } from "../interface";
import { useAppSelector } from "@/app/hooks/reduxHooks";
import { fetchHistoryData } from "@/services/history/history.service";
import { useSelector, useDispatch } from "react-redux";
import { selectSearchQuery } from "@/app/store/searchSlice";

export default function HistoryTable({ search }: HistoryTableProps) {
  const [page, setPage] = useState(0);
  const [data, setData] = useState<HistoryData[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const rowsPerPage = 10;

  const searchQuery = useSelector(selectSearchQuery);
  const dispatch = useDispatch();

  const { productTypeCode } = useAppSelector((state) => state.productType);

  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    if (!productTypeCode) return;
    const loadData = async () => {
      try {
        setLoading(true);
        let filters: Filters = {
          productTypeCode: productTypeCode,
        };
        if (searchQuery) {
          filters = {
            globalSearch: searchQuery,
            ...filters,
          };
        }
        const {
          data: transformedData,
          totalCount,
          page: currentPage,
        } = await fetchHistoryData({
          page,
          rowsPerPage,
          sortBy,
          sortOrder,
          search,
          filters: filters,
          includeFields: {
            orderHistories: [
              "itemNumber",
              "createdAt",
              "submissionVersion",
              "itemNumberVersion",
              "pipelineStatus",
              "productTypeId",
              "orderName",
            ],
            users: ["name"],
          },
        });

        setData(transformedData);
        setTotalItems(totalCount);
        setPage(currentPage);
      } catch (err) {
        console.error("Error loading product orders:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
    // const debouncedSearch = debounce(() => {
    //   loadData();
    // }, 700);

    // debouncedSearch();
    // return () => debouncedSearch.cancel();
  }, [page, search, productTypeCode, sortBy, sortOrder, searchQuery, dispatch]);

  const memoizedData = useMemo(() => data, [data]);

  const handleSortChange = (columnId: string) => {
    if (sortBy === columnId) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(columnId);
      setSortOrder("asc");
    }
  };

  return (
    <DynamicTable
      columns={historyColumns}
      data={memoizedData}
      page={page}
      rowsPerPage={rowsPerPage}
      totalItems={totalItems}
      onPageChange={setPage}
      showEditAction={false}
      loading={loading}
      sortBy={sortBy}
      sortOrder={sortOrder}
      onSortChange={handleSortChange}
    />
  );
}
