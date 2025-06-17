"use client";

import React, { useState } from "react";
import data from "@/dummy_data/product_orders.json";
import DynamicTable from "@/components/DynamicTable/DynamicTable";
import { ColumnDefinition } from "@/interfaces/table";

export default function ProductOrdersClient() {
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;
  const totalItems = data.length;

  const columns: ColumnDefinition[] = [
    {
      id: "id",
      label: "Order ID (Version)",
      render: (_, row) => `${row.id} (${row.version})`,
    },
    { id: "name", label: "Name" },
    { id: "finalizedAt", label: "Finalized At" },
    { id: "productType", label: "Product Type" },
    { id: "version", label: "Submission Version", align: "center" },
  ];

  return (
    <DynamicTable
      columns={columns}
      data={data.slice(page * rowsPerPage, (page + 1) * rowsPerPage)}
      onEdit={(id) => console.log("Edit", id)}
      page={page}
      rowsPerPage={rowsPerPage}
      totalItems={totalItems}
      onPageChange={setPage}
    />
  );
}
