"use client";

import React, { useEffect, useState, useMemo } from "react";
import DynamicTable from "@/components/DynamicTable/DynamicTable";
import { ApiOrder, ColumnDefinition, ProductOrder } from "@/interfaces/table";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/app/hooks/reduxHooks";
import { formatDateMMDDYYYY } from "@/utils/formatters";
import ProductTypePopup from "./Modal/ProductType";
import Cookies from "js-cookie";

export default function ProductOrdersClient() {
  const { productTypeCode, productTypeName } = useAppSelector(
    (state) => state.productType,
  );
  const [page, setPage] = useState(1);
  const [data, setData] = useState<ProductOrder[]>([]);
  const rowsPerPage = 10;
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  const handleEdit = (id: string) => {
    console.log("ID is required for future purpose", id);
    router.push("productOrder/edit");
  };

  const handlePopupClose = () => {
    setShowPopup(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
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
        setData(list);
        setTotalItems(json.totalCount || list.length);
        setLoading(false);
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
        label: "Order ID (Version)",
        render: (_: unknown, row: ProductOrder) =>
          `${row.itemNumber} (${row.submissionVersion})`,
      },
      {
        id: "productType",
        label: "Product Name",
        render: (_: unknown, row: ProductOrder) => row.productType,
      },
      {
        id: "finalizedDate",
        label: "Finalized At",
        render: (_: unknown, row: ProductOrder) =>
          formatDateMMDDYYYY(row.finalizedDate),
      },
      {
        id: "productFamily",
        label: "Product Type",
        render: () => productTypeName,
      },
      {
        id: "submissionVersion",
        label: "Submission Version",
        align: "center",
        render: (_: unknown, row: ProductOrder) => row.submissionVersion,
      },
    ],
    [productTypeName],
  );

  const memoizedData = useMemo(() => data, [data]);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasProductType = Cookies.get("productType");
    if (!hasProductType) {
      setShowPopup(true);
    }
  }, []);

  return (
    <>
      <DynamicTable
        columns={columns}
        data={memoizedData}
        onEdit={handleEdit}
        page={page}
        rowsPerPage={rowsPerPage}
        totalItems={totalItems}
        onPageChange={setPage}
        hidePageNumber={true}
        loading={loading}
      />
      <ProductTypePopup open={showPopup} onClose={handlePopupClose} />
    </>
  );
}
