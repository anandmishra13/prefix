"use client";

import React, { useEffect, useState, useRef } from "react";
import { Box } from "@mui/material";
import ProductDetails from "@/components/orderDetails/ProductOrderDetails";
import EditProductOrder from "@/components/orderDetails/EditProductOrder";
import styles from "@/app/(pages)/history/history.module.scss";
import SpinnerLoader from "@/components/SpinnerLoader";
import { HistoryDetails } from "../../types/interface";
import { useAppSelector } from "@/app/hooks/reduxHooks";
import { useParams } from "next/navigation";
import { formatDateTimeMMDDYYYY } from "@/utils/formatters";
import { FieldItem } from "@/interfaces/editProduct";
import { systemField } from "@/app/(pages)/productOrder/constants/systemFields";
import apiReq from "@/utils/axiosInstance";

const HistoryDetailsPage = () => {
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const { productTypeCode } = useAppSelector((state) => state.productType);
  const [data, setData] = useState<HistoryDetails>();
  const hasFetched = useRef(false);
  const [orderFields, setOrderFields] = useState<FieldItem[]>();
  const [systemFields, setSystemFields] = useState<FieldItem[]>(systemField);
  const [paxTag, setPaxTag] = useState<string>();

  useEffect(() => {
    const paramsData = params?.params || [];

    if (hasFetched.current) return;

    setLoading(true);
    const fetchData = async () => {
      try {
        setLoading(true);
        const reqBody = {
          orderHistoryId: paramsData[0],
          includeDecodedData: true,
        };
        const encodedData = encodeURIComponent(JSON.stringify(reqBody));
        const response = await apiReq.get(
          `/api/order_histories/view?data=${encodedData}`,
        );

        const json = await response.data;
        const orderHistory = json.orderHistory;
        const decodedOrderData = orderHistory.decodedOrderData;
        const decodedChangedOrderData = orderHistory.decodedChangedOrderData;
        const orderFields: FieldItem[] = Object.keys(decodedOrderData)
          .map((key) => ({
            label: key,
            key: key,
            original: decodedOrderData[key],
            submitted: decodedChangedOrderData[key] ?? "",
          }))
          .sort((a, b) => a.label.localeCompare(b.label));

        const updatedSystemFields = systemField.map((field) => ({
          ...field,
          value: field.key !== undefined ? json.orderHistory[field.key] : "",
        }));

        setOrderFields(orderFields);
        setSystemFields(updatedSystemFields);
        setPaxTag(orderHistory.paxTag);
        setData(json);
        setLoading(false);
      } catch (err) {
        console.error("Error loading product orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [productTypeCode, params]);

  const handleOrderFieldChange = (cfKey: string, newValue: string) => {
    setOrderFields((prev) => {
      if (prev) {
        return prev.map((field) =>
          field.key === cfKey ? { ...field, value: newValue } : field,
        );
      }
    });
  };

  if (loading) return <SpinnerLoader open={true} />;

  return (
    <Box className={styles.historyDetailsContainer}>
      <ProductDetails
        mode="edit"
        productDetails={[
          {
            key: "productType",
            label: "Origin Product",
            submitted: data?.metadata.productTypeDetails.name,
            visibleIn: "both",
          },
          {
            key: "orderId",
            label: "Item Number (Version)",
            submitted: `${data?.metadata.orderDetails.itemNumber} (${data?.metadata.orderDetails.version})`,
            visibleIn: "both",
          },
          {
            key: "cfcoVersion",
            label: "CF-CO Version",
            submitted: data?.metadata.lookupVersionDetails.versionName,
            visibleIn: "both",
          },
          {
            key: "submittedBy",
            label: "Submitted By",
            submitted: data?.orderHistory.userDetails.name,
            visibleIn: "both",
          },
          {
            key: "submittedAt",
            label: "Submitted At",
            submitted: formatDateTimeMMDDYYYY(
              data?.metadata.orderDetails.submittedAt as string,
            ),
            visibleIn: "both",
          },
          {
            key: "submissionHistory",
            label: "Submission Version",
            submitted: data?.metadata.orderDetails.submissionVersion,
            visibleIn: "both",
          },
        ]}
        itemNumber={data?.metadata.orderDetails.itemNumber}
      />

      <EditProductOrder
        orderFields={
          orderFields !== undefined
            ? orderFields.map(({ key, label, original, submitted }) => ({
                key,
                label,
                original,
                value: submitted ?? "",
                editable: false,
              }))
            : []
        }
        systemFields={
          systemFields
            ? systemFields.map(({ key, label, value }) => ({
                label,
                key,
                value,
                editable: false,
              }))
            : []
        }
        paxTags={paxTag}
        onChange={() => {}}
        onPaxChange={() => {}}
        handleOrderFieldChange={handleOrderFieldChange}
        mode="view"
      />

      {/* <Box className={styles.systemFieldsTitle}>
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="subtitle1" fontWeight={600}>
            System Fields
          </Typography>
          <Checkbox checked />
        </Box>

        <Divider sx={{ mb: 2 }} />
      </Box> */}
    </Box>
  );
};

export default HistoryDetailsPage;
