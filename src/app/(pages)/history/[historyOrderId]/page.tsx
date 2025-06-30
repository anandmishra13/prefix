"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Checkbox,
  CircularProgress,
  Divider,
  Typography,
} from "@mui/material";
import ProductDetails from "@/components/orderDetails/ProductOrderDetails";
import EditProductOrder from "@/components/orderDetails/EditProductOrder";
import SystemFields from "@/components/orderDetails/SystemFields";
import historyDetailsDummyData from "@/dummy_data/history_data.json";
import styles from "@/app/(pages)/history/history.module.scss";

const HistoryDetailsPage = () => {
  const [loading, setLoading] = useState(true);

  const dummyData = {
    productDetails: historyDetailsDummyData.productDetails,
    orderDetails: historyDetailsDummyData.orderDetails,
    systemFields: historyDetailsDummyData.systemFields,
    paxVersion: historyDetailsDummyData.paxVersion,
  };

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) return <CircularProgress />;

  return (
    <Box className={styles.historyDetailsContainer}>
      <ProductDetails
        mode="view"
        productDetails={[
          {
            key: "productType",
            label: "Product Type",
            submitted: dummyData.productDetails.productType,
            visibleIn: "both",
          },
          {
            key: "orderId",
            label: "Order ID",
            submitted: dummyData.productDetails.orderId,
            visibleIn: "both",
          },
          {
            key: "cfcoVersion",
            label: "CF-CO Version",
            submitted: dummyData.productDetails.cfcoVersion,
            visibleIn: "both",
          },
          {
            key: "finalizedAt",
            label: "Finalized At",
            submitted: dummyData.productDetails.finalizedAt,
            visibleIn: "both",
          },
          {
            key: "submittedAt",
            label: "Submitted At",
            submitted: dummyData.productDetails.submittedAt,
            visibleIn: "view",
          },
          {
            key: "submissionVersion",
            label: "Submission Version",
            submitted: dummyData.productDetails.submissionVersion,
            visibleIn: "view",
          },
          {
            key: "history",
            label: "Submission History",
            submitted: dummyData.productDetails.history,
            visibleIn: "edit",
          },
        ]}
      />

      <EditProductOrder
        orderFields={dummyData.orderDetails.map(
          ({ key, label, original, submitted }) => ({
            key,
            label,
            original,
            value: submitted ?? "",
            editable: false,
          }),
        )}
        systemFields={dummyData.systemFields.map(({ key, label, value }) => ({
          key,
          label,
          value,
          editable: false,
        }))}
        paxVersion={dummyData.paxVersion}
        onChange={() => {}}
        onPaxChange={() => {}}
        mode="view"
      />

      <Box className={styles.systemFieldsTitle}>
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="subtitle1" fontWeight={600}>
            System Fields
          </Typography>
          <Checkbox checked />
        </Box>

        <Divider sx={{ mb: 2 }} />

        <SystemFields
          systemFields={dummyData.systemFields.map(({ key, label, value }) => ({
            key,
            label,
            value,
            editable: false,
          }))}
          onChange={() => {}}
          mode="view"
        />
      </Box>
    </Box>
  );
};

export default HistoryDetailsPage;
