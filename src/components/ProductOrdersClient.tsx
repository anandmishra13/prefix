"use client";

import React, { useEffect, useState, useMemo } from "react";
import DynamicTable from "@/components/DynamicTable/DynamicTable";
import { ColumnDefinition, RowData } from "@/interfaces/table";
import { useProductType } from "@/context/ProductTypeContext";
import { useRouter } from "next/navigation";

interface ProductOrder extends RowData {
  itemNumber: string;
  productType: string;
  finalizedDate: string;
  submissionVersion: string;
  productFamilyFromOriginProduct: string;
}

interface ApiOrder {
  id: string;
  attributes?: {
    itemNumber?: string;
    productType?: string;
    finalizedDate?: string;
    submissionVersion?: string;
    productFamilyFromOriginProduct?: string;
  };
}

export default function ProductOrdersClient() {
  const { productTypeCode } = useProductType();
  const [page, setPage] = useState(1);
  const [data, setData] = useState<ProductOrder[]>([]);
  const rowsPerPage = 10;
  const [totalItems, setTotalItems] = useState(0);

  const router = useRouter();

  const handleEdit = (id: string) => {
    console.log("ID is required for future purpose", id);
    router.push("productOrder/edit");
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const requestBody = {
          filters: {
            productTypeCode: productTypeCode,
          },
          orderBy: "asc",
          maxPageLimit: false,
          pageLimit: rowsPerPage,
          page: page,
        };

        const encodedData = encodeURIComponent(JSON.stringify(requestBody));
        const response = await fetch(
          `/api/orders_data/list?data=${encodedData}`,
        );

        if (!response.ok) throw new Error("Failed to fetch product orders");

        const json = await response.json();
        const list: ProductOrder[] = ((json?.list as ApiOrder[]) || []).map(
          (item) => ({
            id: item.id,
            itemNumber: item.attributes?.itemNumber || "",
            productType: item.attributes?.productType || "",
            finalizedDate: item.attributes?.finalizedDate || "",
            submissionVersion: item.attributes?.submissionVersion || "00",
            productFamilyFromOriginProduct:
              item.attributes?.productFamilyFromOriginProduct || "",
          }),
        );
        console.log(list);
        setData(list);
        setTotalItems(json.totalCount || list.length);
      } catch (err) {
        console.error("Error loading product orders:", err);
      }
    };

    if (productTypeCode) {
      fetchData();
    }
  }, [page, productTypeCode]);

  const columns = useMemo<ColumnDefinition<ProductOrder>[]>(
    () => [
      {
        id: "itemNumber",
        label: "Order ID (itemNumber)",
        render: (_, row) => row.itemNumber,
      },
      {
        id: "productType",
        label: "Product Type",
        render: (_, row) => row.productType,
      },
      {
        id: "finalizedDate",
        label: "Finalized At",
        render: (_, row) => row.finalizedDate,
      },
      {
        id: "productFamily",
        label: "Product Family",
        render: (_, row) => row.productFamilyFromOriginProduct,
      },
      {
        id: "submissionVersion",
        label: "Submission Version",
        align: "center",
        render: (_, row) => row.submissionVersion,
      },
    ],
    [],
  );

  const memoizedData = useMemo(() => data, [data]);

  return (
    <DynamicTable
      columns={columns}
      data={memoizedData}
      onEdit={(id) => handleEdit(id)}
      page={page}
      rowsPerPage={rowsPerPage}
      totalItems={totalItems}
      onPageChange={setPage}
    />
  );
}
