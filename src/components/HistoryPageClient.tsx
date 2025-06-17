"use client";

import React, { useState } from "react";
import { historyColumns } from "@/components/HistoryColumn";
import DynamicTable from "@/components/DynamicTable/DynamicTable";

const mockData = Array.from({ length: 100 }, (_, i) => ({
  orderIdVersion: `P-2345 (1)`,
  name: i % 2 === 0 ? "Portable ECG Monitor..." : "Portable ECG System",
  updatedBy: i % 2 === 0 ? "John Doe" : "Charlie Williamson",
  status: i % 7 === 5 ? "Failed" : "Triggered",
  lastSubmitted: "12/05/2025",
  submissionVersion: (i % 3) + 1,
}));

export default function HistoryPageClient() {
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;

  const paginatedData = mockData.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage,
  );

  return (
    <DynamicTable
      columns={historyColumns}
      data={paginatedData}
      page={page}
      rowsPerPage={rowsPerPage}
      totalItems={mockData.length}
      onPageChange={setPage}
      showEditAction={false} // Action icons are custom rendered
    />
  );
}
