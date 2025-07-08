"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, Button } from "@mui/material";
import PageContentWrapper from "@/components/PageWrapper";
import ProductDetails from "@/components/orderDetails/ProductOrderDetails"; // Summary component
import EditProductOrder from "@/components/orderDetails/EditProductOrder"; // Editable form
import { FieldItem, ProductDetailData } from "@/interfaces/editProduct";
import { useParams, useRouter } from "next/navigation";
import SpinnerLoader from "@/components/SpinnerLoader";
import { formatDateTimeMMDDYYYY } from "@/utils/formatters";
// import { parseOrderFieldsFromConfig } from "@/utils/common/parseOrderFields";
import {
  ProductDetail,
  systemField,
} from "@/app/(pages)/productOrder/constants/systemFields";
import styles from "@/app/(pages)/history/history.module.scss";
import { parseOrderHistoryFieldsFromConfig } from "@/utils/common/parseOrderHistoryFieldsFromConfig";

const HistoryClone = () => {
  const [orderFields, setOrderFields] = useState<FieldItem[]>([]);
  const [paxVersion, setPaxVersion] = useState({ major: "", minor: "" });
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const router = useRouter();
  const hasFetched = useRef(false);
  const [productDetails, setProductDetails] =
    useState<ProductDetailData>(ProductDetail);
  const [systemFields, setSystemFields] = useState<FieldItem[]>(systemField);

  useEffect(() => {
    const paramsData = params?.params || [];

    if (hasFetched.current) return;

    const fetchOrderData = async () => {
      setLoading(true);
      try {
        const reqBody = {
          orderHistoryId: paramsData[0],
          includeMappingAndDictionary: true,
          includeEncodedData: true,
        };
        console.log(reqBody);
        const encodedData = encodeURIComponent(JSON.stringify(reqBody));
        const response = await fetch(
          `/api/order_histories/clone/get?data=${encodedData}`,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch product orders");
        }

        const json = await response.json();
        setProductDetails({
          productType: json.metadata.productTypeDetails.name,
          orderId: json.metadata.orderDetails.itemNumber,
          cfcoVersion: json.metadata.lookupVersionDetails.versionName,
          finalizedAt: json.metadata.orderDetails.finalizedDate,
          submissionHistory: json.metadata.orderDetails.submissionVersion,
          version: json.metadata.orderDetails.version,
        });

        const fields = parseOrderHistoryFieldsFromConfig(
          json.dictionary,
          json.optionsMap,
          json.orderHistory.encodedOrderData.list[0].attributes
            .configurationString,
          json.orderHistory.encodedChangedOrderData.mappedSection,
          json.orderHistory.encodedChangedOrderData.unmappedSection,
        );

        const updatedSystemFields = systemField.map((field) => ({
          ...field,
          value: field.key !== undefined ? json.orderHistory[field.key] : "",
        }));

        setOrderFields(fields);
        setSystemFields(updatedSystemFields);
        setPaxVersion({
          major: json.orderHistory.paxMajor,
          minor: json.orderHistory.paxMinor,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    hasFetched.current = true;
    fetchOrderData();
  }, [params, router]);

  const handleFieldChange = (key: string, newValue: string) => {
    setOrderFields((prev) =>
      prev.map((field) =>
        field.key === key ? { ...field, value: newValue } : field,
      ),
    );

    setSystemFields((prev) =>
      prev.map((field) =>
        field.key === key ? { ...field, value: newValue } : field,
      ),
    );
  };

  const handlePaxChange = (key: "major" | "minor", value: string) => {
    setPaxVersion((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    // console.log("Order Fields:", orderFields);
    // console.log("System Fields:", systemFields);
    // console.log("PAX Version:", paxVersion);
    // alert("Product order saved successfully!");
  };

  const handleCancel = () => {
    router.push("/history");
  };

  const handleOrderFieldChange = (cfKey: string, newValue: string) => {
    console.log("cfKey", cfKey, "newValue", newValue);
    // setOrderFields((prev) => {
    //   if(prev){
    //     return (prev.map((field) =>
    //       field.key === cfKey ? { ...field, value: newValue } : field
    //     ))
    //   }
    // });
  };

  if (loading) return <SpinnerLoader open={true} />;

  return (
    <Box className={styles.historyDetailsContainer}>
      <PageContentWrapper>
        <Box
          display="flex"
          flexDirection="column"
          gap={4}
          overflow={"hidden"}
          mb={"10%"}
        >
          {/* Product Summary */}
          <ProductDetails
            mode="edit"
            productDetails={[
              {
                key: "productType",
                label: "Product Type",
                submitted: productDetails.productType,
                visibleIn: "both",
              },
              {
                key: "orderId",
                label: "Order ID (Version)",
                submitted: `${productDetails.orderId} (${productDetails.version})`,
                visibleIn: "both",
              },
              {
                key: "cfcoVersion",
                label: "CF-CO Version",
                submitted: productDetails.cfcoVersion,
                visibleIn: "both",
              },
              {
                key: "finalizedAt",
                label: "Finalized At",
                submitted: formatDateTimeMMDDYYYY(productDetails.finalizedAt),
                visibleIn: "both",
              },
              {
                key: "submissionHistory",
                label: "Submission History",
                submitted: productDetails.submissionHistory,
                visibleIn: "edit",
              },
            ]}
          />

          {/* Editable Form */}
          <EditProductOrder
            orderFields={orderFields}
            systemFields={systemFields as FieldItem[]}
            paxVersion={paxVersion}
            onChange={handleFieldChange}
            onPaxChange={handlePaxChange}
            mode="edit"
            handleOrderFieldChange={handleOrderFieldChange}
          />
        </Box>
      </PageContentWrapper>
      <Box
        display="flex"
        justifyContent="flex-end"
        gap={2}
        bgcolor="white"
        p={2}
        pr={4}
        position={"absolute"}
        bottom={"0%"}
        right={"0%"}
        width={"100%"}
        borderTop="1px solid #eee"
      >
        <Button
          variant="outlined"
          sx={{
            textTransform: "none",
            color: "#00886F",
            borderColor: "#00886F",
          }}
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          sx={{
            textTransform: "none",
            backgroundColor: "#00886F",
            color: "#FFF",
          }}
        >
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default HistoryClone;
