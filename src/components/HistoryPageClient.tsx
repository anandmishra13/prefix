"use client";

import React, { useEffect, useState, useMemo } from "react";
import { historyColumns } from "@/components/HistoryColumn";
import DynamicTable from "@/components/DynamicTable/DynamicTable";
import moment from "moment";
import { HistoryData } from "@/interfaces/historyPage";

export default function HistoryPageClient() {
  const [page, setPage] = useState(0);
  const [data, setData] = useState<HistoryData[]>([]);
  const rowsPerPage = 10;
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
        };

        const encodedData = encodeURIComponent(JSON.stringify(reqBody));
        const response = await fetch(
          `/api/order_histories/list?data=${encodedData}`,
        );

        if (!response.ok) throw new Error("Failed to fetch product orders");

        const json = await response.json();
        console.log("json", json);

        const list = json?.list || [];
        const transformedData: HistoryData[] = list.map(
          (item: HistoryData) => ({
            orderIdVersion: `${item.itemNumber} (${item.itemNumberVersion})`,
            name: "--",
            updatedBy: item?.userDetails?.name || "--",
            status: item?.pipelineStatus || "--",
            lastSubmitted: moment(item?.createdAt).format("DD/MM/YYYY"),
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
  }, [page]);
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
