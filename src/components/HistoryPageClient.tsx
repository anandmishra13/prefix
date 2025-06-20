"use client";

import React, { useEffect, useState, useMemo } from "react";
import { historyColumns } from "@/components/HistoryColumn";
import DynamicTable from "@/components/DynamicTable/DynamicTable";
import moment from "moment";

// const mockData = Array.from({ length: 100 }, (_, i) => ({
//   orderIdVersion: `P-2345 (1)`,
//   name: i % 2 === 0 ? "Portable ECG Monitor..." : "Portable ECG System",
//   updatedBy: i % 2 === 0 ? "John Doe" : "Charlie Williamson",
//   status: i % 7 === 5 ? "Failed" : "Triggered",
//   lastSubmitted: "12/05/2025",
//   submissionVersion: (i % 3) + 1,
// }));
interface HistoryData {
  itemNumber: string;
  createdAt: string;
  submissionVersion: string;
  itemNumberVersion: string;
  pipelineStatus: string;
  productTypeId: string;
  userDetails: {
    name: string;
  };
}

export default function HistoryPageClient() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<HistoryData[]>([]);
  const rowsPerPage = 10;
  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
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
          page: page,
        };

        const encodedData = encodeURIComponent(JSON.stringify(reqBody));
        const response = await fetch(
          `/api/order_histories/list?data=${encodedData}`,
        );

        if (!response.ok) throw new Error("Failed to fetch product orders");

        const json = await response.json();
        console.log("json", json);

        const list = json?.list || [];

        const transformedData = list.map((item: HistoryData) => ({
          orderIdVersion: `${item.itemNumber} (${item.itemNumberVersion})`,
          name: "--",
          updatedBy: item?.userDetails?.name || "--",
          status: item?.pipelineStatus || "--",
          lastSubmitted: moment(item?.createdAt).format("DD/MM/YYYY"),
          submissionVersion: item?.submissionVersion || "--",
        }));

        setData(transformedData);
        setTotalItems(json.totalCount || list.length);
      } catch (err) {
        console.error("Error loading product orders:", err);
      }
    };

    fetchData();
  }, [page]);
  // const paginatedData = mockData.slice(
  //   page * rowsPerPage,
  //   (page + 1) * rowsPerPage,
  // );
  const memoizedData = useMemo(() => data, [data]);

  return (
    <DynamicTable
      columns={historyColumns}
      data={memoizedData}
      page={page}
      rowsPerPage={rowsPerPage}
      totalItems={totalItems}
      onPageChange={setPage}
      showEditAction={false} // Action icons are custom rendered
    />
  );
}
