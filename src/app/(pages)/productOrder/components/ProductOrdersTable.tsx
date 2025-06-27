"use client";

import React, { useEffect, useState, useMemo } from "react";
import DynamicTable from "@/components/DynamicTable/DynamicTable";
import {
  ProductOrderData,
  ProductOrdersTableProps,
  ReqBody,
} from "../interface";
import { useAppSelector } from "@/app/hooks/reduxHooks";
import { formatDateMMDDYYYY } from "@/utils/formatters";
import ProductOrderActionButtons from "./ProductOrderActionButtons";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { selectSearchQuery } from "@/app/store/searchSlice";

export default function ProductOrdersTable({
  search,
}: ProductOrdersTableProps) {
  const { productTypeCode, productTypeName } = useAppSelector(
    (state) => state.productType,
  );
  const [page, setPage] = useState(0);
  const [data, setData] = useState<ProductOrderData[]>([]);
  const rowsPerPage = 10;
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<string>("itemNumber");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const router = useRouter();
  const searchQuery = useSelector(selectSearchQuery);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!productTypeCode) return;
    const fetchData = async () => {
      try {
        setLoading(true);
        const reqBody: ReqBody = {
          filters: {
            productTypeCode: productTypeCode,
          },
          excludeFields: [
            "configurationString",
            "configurationStringAsJSON",
            "comment",
            "createdFrom",
            "createdFrom_strongRef",
            "customer",
            "customerReference",
            "fbomDate",
            "fbomRevision",
            "hasBeenCustomized",
            "hasBeenReconfigured",
            "originProduct_strongRef",
            "productCode",
            "source",
          ],
          orderBy: sortOrder,
          sortBy: sortBy,
          maxPageLimit: false,
          pageLimit: rowsPerPage,
          page: page + 1,
        };
        if (searchQuery) {
          reqBody.filters = {
            itemNumber: searchQuery,
            ...reqBody.filters,
          };
        }
        const encodedData = encodeURIComponent(JSON.stringify(reqBody));
        const response = await fetch(
          `/api/orders_data/list?data=${encodedData}`,
        );
        if (!response.ok) throw new Error("Failed to fetch product orders");
        const json = await response.json();
        const list = json?.list || [];
        // @ts-expect-error: API response is not guaranteed to match ProductOrderData
        const transformedData: ProductOrderData[] = list.map((item) => ({
          id: item.id,
          itemNumber: item.attributes?.itemNumber || "",
          version: item.attributes?.version || "00",
          productType: item.attributes?.productType || "",
          finalizedDate: item.attributes?.finalizedDate || "",
          submissionVersion: item.attributes?.submissionVersion || "00",
          productFamilyFromOriginProduct:
            item.attributes?.productFamilyFromOriginProduct || "",
        }));
        setData(transformedData);
        setTotalItems(json.totalCount || transformedData.length);
        setPage(json.page ? json.page - 1 : 0);
        setLoading(false);
      } catch (err) {
        console.error("Error loading product orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page, search, productTypeCode, sortBy, sortOrder, searchQuery, dispatch]);

  const handleEdit = () => {
    router.push("productOrder/edit");
  };

  const handleSortChange = (columnId: string) => {
    if (sortBy === columnId) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(columnId);
      setSortOrder("asc");
    }
  };

  const columns = useMemo(
    () => [
      {
        id: "itemNumber",
        label: "Order ID (Version)",
        sortable: true,
        sortByName: "itemNumber",
        render: (_: unknown, row: ProductOrderData) =>
          `${row.itemNumber} (${row.version})`,
      },
      {
        id: "productType",
        label: "Product Name",
        render: (_: unknown, row: ProductOrderData) => row.productType,
      },
      {
        id: "finalizedDate",
        label: "Finalized At",
        render: (_: unknown, row: ProductOrderData) =>
          formatDateMMDDYYYY(row.finalizedDate),
      },
      {
        id: "productFamilyFromOriginProduct",
        label: "Product Type",
        render: () => productTypeName,
      },
      {
        id: "submissionVersion",
        label: "Submission Version",
        align: "center",
        render: (_: unknown, row: ProductOrderData) => row.submissionVersion,
      },
      {
        id: "actions",
        label: "Actions",
        align: "center",
        render: (_: unknown, row: ProductOrderData) => (
          <ProductOrderActionButtons orderId={row.id} onEdit={handleEdit} />
        ),
      },
    ],
    [productTypeName],
  );

  const memoizedData = useMemo(() => data, [data]);

  return (
    <DynamicTable
      columns={columns}
      data={memoizedData}
      page={page}
      rowsPerPage={rowsPerPage}
      totalItems={totalItems}
      onPageChange={setPage}
      showEditAction={false}
      loading={loading}
      hidePageNumber={true}
      onEdit={handleEdit}
      sortBy={sortBy}
      sortOrder={sortOrder}
      onSortChange={handleSortChange}
    />
  );
}
