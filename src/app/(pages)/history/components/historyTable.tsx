"use client";

import React, { useEffect, useState, useMemo } from "react";
import { historyColumns } from "@/app/(pages)/history/components/HistoryColumn";
import DynamicTable from "@/components/DynamicTable/DynamicTable";
import { HistoryData, HistoryTableProps, STATUS_LABEL } from "../interface";
import { formatDateMMDDYYYY } from "@/utils/formatters";
import debounce from "lodash/debounce";
import { ReqBody } from "../interface/index";
import { useAppSelector } from "@/app/hooks/reduxHooks";

export default function HistoryTable({ search }: HistoryTableProps) {
  const [page, setPage] = useState(0);
  const [data, setData] = useState<HistoryData[]>([]);
  const rowsPerPage = 10;
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const { productTypeCode } = useAppSelector((state) => state.productType);
  const [sortBy, setSortBy] = useState<string>("createdAt"); // e.g., 'USER_NAME'
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const reqBody: ReqBody = {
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
          paginationDataRequired: true,
          includeUserDetails: true,
          includeProductTypeDetails: false,
          includeLookupVersionDetails: false,
          orderBy: sortOrder,
          // sortBy: "createdAt",
          sortBy: sortBy,
          pageLimit: rowsPerPage,
          page: page + 1,
          filters: {
            productTypeCode: productTypeCode,
          },
        };
        if (search) {
          reqBody.filters = {
            globalSearch: search.toLowerCase(),
            ...reqBody.filters,
          };
        }
        console.log("reqBody", reqBody);
        const encodedData = encodeURIComponent(JSON.stringify(reqBody));
        const response = await fetch(
          `/api/order_histories/list?data=${encodedData}`,
        );

        if (!response.ok) throw new Error("Failed to fetch product orders");

        const json = await response.json();

        const list = json?.list || [];
        const transformedData: HistoryData[] = list.map(
          (item: HistoryData) => ({
            orderIdVersion: `${item.itemNumber} (${item.itemNumberVersion})`,
            name: item?.orderName ?? "--",
            updatedBy: item?.userDetails?.name || "--",
            status:
              STATUS_LABEL[item?.pipelineStatus as keyof typeof STATUS_LABEL] ||
              "--",
            lastSubmitted: formatDateMMDDYYYY(item?.createdAt),
            submissionVersion: item?.submissionVersion || "--",
          }),
        );

        setData(transformedData);
        setTotalItems(json.totalCount);
        setPage(json.page - 1);
        setLoading(false);
      } catch (err) {
        console.error("Error loading product orders:", err);
      }
    };
    const debouncedSearch = debounce((term: string) => {
      fetchData();
      console.log("Searching for", term);
    }, 700);
    debouncedSearch(search);
  }, [page, search, productTypeCode, sortBy, sortOrder]);

  const memoizedData = useMemo(() => data, [data]);

  const onSortChange = (field: string) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
    console.log("field", sortBy, sortOrder);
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
      onSortChange={(field) => onSortChange(field)}
    />
  );
}
