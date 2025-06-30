"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import { historyColumns } from "@/app/(pages)/history/components/HistoryColumn";
import DynamicTable from "@/components/DynamicTable/DynamicTable";
import { HistoryData, HistoryTableProps } from "../interface";
import { useAppSelector } from "@/app/hooks/reduxHooks";
// import moment from "moment";

export default function HistoryTable({ search }: HistoryTableProps) {
  const [data, setData] = useState<HistoryData[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const { productTypeCode } = useAppSelector((state) => state.productType);

  useEffect(() => {
    setLoading(true);
    setPage(1);
    fetchData(1, true);
  }, [search, productTypeCode, sortBy, sortOrder]);

  const fetchData = async (pageToFetch: number, reset = false) => {
    setLoadingMore(true);
    try {
      // Replace with your actual API call
      const response = await fetch(
        `/api/history?page=${pageToFetch}&sortBy=${sortBy}&sortOrder=${sortOrder}&search=${search || ""}`,
      );
      const json = await response.json();
      if (reset) {
        setData(json.data);
      } else {
        setData((prev) => [...prev, ...json.data]);
      }
      setHasMore(json.data.length > 0);
    } catch {
      setHasMore(false);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const handleLoadMore = useCallback(() => {
    if (!loadingMore && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchData(nextPage);
    }
  }, [page, loadingMore, hasMore, sortBy, sortOrder, search, productTypeCode]);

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
      showEditAction={false}
      loading={loading && page === 1}
      sortBy={sortBy}
      sortOrder={sortOrder}
      onSortChange={handleSortChange}
      onLoadMore={handleLoadMore}
      hasMore={hasMore}
      loadingMore={loadingMore}
    />
  );
}
