"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Checkbox,
  CircularProgress,
  Divider,
  Typography,
} from "@mui/material";
import PageContentWrapper from "@/components/PageWrapper";
import ProductDetails from "@/components/orderDetails/ProductOrderDetails"; // Summary component
import EditProductOrder from "@/components/orderDetails/EditProductOrder"; // Reused as read-only view
import SystemFields from "@/components/orderDetails/SystemFields";
import historyDetailsDummyData from "@/dummy_data/history_data.json";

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
    <PageContentWrapper>
      <Box
        display="flex"
        flexDirection="column"
        gap={2}
        overflow="hidden"
        mb={"5%"}
      >
        {/* Product Summary */}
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

        {/* Read-only View */}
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

        <Box p={2} sx={{ backgroundColor: "white", borderRadius: 2 }}>
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="subtitle1" fontWeight={600}>
              System Fields
            </Typography>
            <Checkbox checked />
          </Box>

          <Divider sx={{ mb: 2 }} />

          <SystemFields
            systemFields={dummyData.systemFields.map(
              ({ key, label, value }) => ({
                key,
                label,
                value,
                editable: false,
              }),
            )}
            onChange={() => {}}
            mode="view"
          />
        </Box>
      </Box>
    </PageContentWrapper>
  );
};

export default HistoryDetailsPage;
