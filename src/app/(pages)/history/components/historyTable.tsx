"use client";

import React, { useEffect, useState } from "react";
import { historyColumns } from "@/app/(pages)/history/components/HistoryColumn";
import DynamicTable from "@/components/DynamicTable/DynamicTable";
import { HistoryData, HistoryTableProps, STATUS_LABEL } from "../interface";
import { formatDateMMDDYYYY } from "@/utils/formatters";

export default function HistoryTable({ search }: HistoryTableProps) {
  const [page, setPage] = useState(0);
  const [data, setData] = useState<HistoryData[]>([]);
  const rowsPerPage = 10;
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("search", search);
    const fetchData = async () => {
      try {
        setLoading(true);
        const reqBody = {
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
          orderBy: "desc",
          sortBy: "createdAt",
          pageLimit: rowsPerPage,
          page: page + 1,
          filters: {
            globalSearch: "",
          },
        };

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
    fetchData();
  }, [page, search]);

  const memoizedData = useMemo(() => data, [data]);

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
    />
  );
}
