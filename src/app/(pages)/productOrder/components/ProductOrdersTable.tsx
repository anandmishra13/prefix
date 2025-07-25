"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { useAppSelector } from "@/app/hooks/reduxHooks";

import DynamicTable from "@/components/DynamicTable/DynamicTable";
import ProductOrderActionButtons from "./ProductOrderActionButtons";

import { formatDateMMDDYYYY } from "@/utils/formatters";
import { AlertType, ProductOrderData, ReqBody } from "../interface";
import { selectSearchQuery } from "@/app/store/searchSlice";
import EllipsedCell from "@/components/EllipsedCell";
import CustomSnackbar from "@/components/CustomSnackbar";

export interface ProductOrderTableProps {
  search: string;
}

export default function ProductOrdersTable({ search }: ProductOrderTableProps) {
  const router = useRouter();
  const searchQuery = useSelector(selectSearchQuery);
  const { productTypeCode, productTypeName, productTypeId } = useAppSelector(
    (state) => state.productType,
  );

  const [data, setData] = useState<ProductOrderData[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<string>("itemNumber");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [pageRender, setPageRender] = useState<boolean>(false);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [message, setMessage] = useState("");
  const [snackbarDuration, setSnackbarDuration] = useState<number>(4000);
  const [snackbarType, setSnackbarType] = useState<AlertType>("success");
  const showNotification = (type: AlertType, error: Error) => {
    setSnackbarDuration(8000);
    setSnackbarType(type);
    setMessage(error.message);
    setShowSnackbar(true);
  };

  const fetchData = useCallback(
    async (pageToFetch: number, reset = false) => {
      setLoadingMore(true);
      if (!productTypeCode) {
        setData([]);
        setHasMore(false);
        // setLoading(false);
        return;
      }

      try {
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
          pageLimit: 10,
          page: pageToFetch,
        };

        if (searchQuery) {
          reqBody.filters = {
            itemNumber: !pageRender ? search : searchQuery,
            ...reqBody.filters,
          };
        }

        const encodedData = encodeURIComponent(JSON.stringify(reqBody));
        const response = await fetch(
          `/api/orders_data/list?data=${encodedData}`,
        );

        // Always parse the response
        if (!response.ok) {
          const resData = await response.json();
          console.error(resData);
          throw new Error(
            `${resData.message || resData.error || "Unknown error"}`,
          );
        }

        const json = await response.json();
        const list = json?.list || [];
        // @ts-expect-error: API response is not guaranteed to match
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

        if (reset) {
          setData(transformedData);
        } else {
          setData((prev) => [...prev, ...transformedData]);
        }

        setHasMore(transformedData.length > 0);
        setPageRender(true);
      } catch (error) {
        console.error(error);
        showNotification("error", error as Error);
        setHasMore(false);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [sortOrder, sortBy, productTypeCode, searchQuery],
  );

  useEffect(() => {
    setPage(1);
    setLoading(true);
    fetchData(1, true);
  }, [searchQuery, productTypeCode, sortBy, sortOrder, fetchData]);

  const handleLoadMore = useCallback(() => {
    if (!loadingMore && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchData(nextPage);
    }
  }, [page, loadingMore, hasMore, fetchData]);

  const handleEdit = useCallback(
    (row: ProductOrderData) => {
      router.push(
        `/productOrder/edit/${productTypeId}/${row.itemNumber}/${row.version}`,
      );
    },
    [productTypeId, router],
  );

  const handleSortChange = (columnId: string) => {
    if (sortBy === columnId && searchQuery === "") {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else if (searchQuery) {
      setSortBy("version");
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
        maxWidth: 150,
        width: 150,
        sortable: true,
        sortByName: "itemNumber",
        render: (_: unknown, row: ProductOrderData) => (
          <EllipsedCell title={`${row.itemNumber} (${row.version})`}>
            {`${row.itemNumber} (${row.version})`}
          </EllipsedCell>
        ),
      },
      {
        id: "productType",
        label: "Product Name",
        maxWidth: 180,
        width: 180,
        render: (_: unknown, row: ProductOrderData) => (
          <EllipsedCell title={row.productType}>{row.productType}</EllipsedCell>
        ),
      },
      {
        id: "finalizedDate",
        label: "Finalized At",
        maxWidth: 110,
        width: 110,
        render: (_: unknown, row: ProductOrderData) => (
          <EllipsedCell title={formatDateMMDDYYYY(row.finalizedDate)}>
            {formatDateMMDDYYYY(row.finalizedDate)}
          </EllipsedCell>
        ),
      },
      {
        id: "productFamilyFromOriginProduct",
        label: "Product Type",
        maxWidth: 100,
        width: 100,
        render: () => (
          <EllipsedCell title={productTypeName}>{productTypeName}</EllipsedCell>
        ),
      },
      {
        id: "submissionVersion",
        label: "Submission Version",
        maxWidth: 110,
        width: 120,
        align: "center",
        render: (_: unknown, row: ProductOrderData) => (
          <EllipsedCell title={row.submissionVersion}>
            {row.submissionVersion}
          </EllipsedCell>
        ),
      },
      {
        id: "actions",
        label: "Actions",
        maxWidth: 100,
        width: 100,
        align: "center",
        render: (_: unknown, row: ProductOrderData) => (
          <ProductOrderActionButtons order={row} onEdit={handleEdit} />
        ),
      },
    ],
    [productTypeName, handleEdit],
  );

  const memoizedData = useMemo(() => data, [data]);

  return (
    <>
      <DynamicTable
        columns={columns}
        data={memoizedData}
        showEditAction={false}
        loading={loading && page === 1}
        sortBy={sortBy === "version" ? "itemNumber" : sortBy}
        sortOrder={sortOrder}
        onSortChange={handleSortChange}
        onLoadMore={handleLoadMore}
        hasMore={hasMore}
        loadingMore={loadingMore}
      />
      <CustomSnackbar
        open={showSnackbar}
        onClose={() => setShowSnackbar(false)}
        message={message}
        severity={snackbarType}
        duration={snackbarDuration}
      />
    </>
  );
}
