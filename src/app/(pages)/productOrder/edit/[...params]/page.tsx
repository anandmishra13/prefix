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
import { parseOrderFieldsFromConfig } from "@/utils/common/parseOrderFields";
import { ProductDetail, systemField } from "../../constants/systemFields";

const EditProductOrderPage = () => {
  const [orderFields, setOrderFields] = useState<FieldItem[]>([]);
  const [paxVersion, setPaxVersion] = useState({ major: "", minor: "" });
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const router = useRouter();
  const hasFetched = useRef(false);

  const [productDetails, setProductDetails] =
    useState<ProductDetailData>(ProductDetail);
  const [systemFields, setSystemFields] = useState<FieldItem[]>(systemField);
  const [isFormValid, setIsFormValid] = useState<boolean>(false);

  useEffect(() => {
    const paramsData = params?.params || [];

    if (hasFetched.current) return;

    if (paramsData.length !== 3) {
      router.replace("/productOrder");
      return;
    }

    const fetchOrderData = async () => {
      setLoading(true);
      try {
        const reqBody = {
          productTypeId: paramsData[0],
          itemNumber: paramsData[1],
          version: paramsData[2],
        };
        const encodedData = encodeURIComponent(JSON.stringify(reqBody));
        const response = await fetch(
          `/api/orders_data/edit/get?data=${encodedData}`,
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

        const orderFields = parseOrderFieldsFromConfig(
          json.dictionary,
          json.optionsMap,
          json.originalData.attributes.configurationString,
        );

        setOrderFields(orderFields);
        setSystemFields(systemField);
        setPaxVersion({
          major: "",
          minor: "",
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

  const handleOrderFieldChange = (cfKey: string, newValue: string) => {
    setOrderFields((prev) =>
      prev.map((field) =>
        field.key === cfKey ? { ...field, value: newValue } : field,
      ),
    );
  };

  const handlePaxChange = (key: "major" | "minor", value: string) => {
    setPaxVersion((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    console.log("Order Fields:", orderFields);
    console.log("System Fields:", systemFields);
    console.log("PAX Version:", paxVersion);
    // console.log('data', data)
  };

  const handleCancel = () => {
    router.push("/productOrder");
  };

  if (loading) return <SpinnerLoader open={true} />;

  return (
    <>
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
                submitted:
                  productDetails.submissionHistory + " Times Submitted",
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
            onValidityChange={setIsFormValid}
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
          disabled={!isFormValid}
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
    </>
  );
};

export default EditProductOrderPage;
