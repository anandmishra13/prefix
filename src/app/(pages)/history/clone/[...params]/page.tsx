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
import {
  ProductDetail,
  systemField,
} from "@/app/(pages)/productOrder/constants/systemFields";
import styles from "@/app/(pages)/history/history.module.scss";
import { parseOrderHistoryFieldsFromConfig } from "@/utils/common/parseOrderHistoryFieldsFromConfig";
import CustomSnackbar from "@/components/CustomSnackbar";
import ConfirmDialog from "@/components/ConfirmDialog";
import { AlertType } from "@/app/(pages)/productOrder/interface";
import { withPermission } from "@/lib/withPermission";
import { Permission } from "@/constants/app/permissions";
import { useUnsavedChangesPrompt } from "@/components/useUnsavedChangedPrompt";
import axios from "@/utils/axiosInstance";

const HistoryClone = () => {
  const [orderFields, setOrderFields] = useState<FieldItem[]>([]);
  const [paxTag, setPaxTag] = useState<string>();
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const router = useRouter();
  const hasFetched = useRef(false);
  const [productDetails, setProductDetails] =
    useState<ProductDetailData>(ProductDetail);
  const [systemFields, setSystemFields] = useState<FieldItem[]>(systemField);
  const [isFormValid, setIsFormValid] = useState<boolean>(false);
  const [loadingType, setLoadingType] = useState<string>("");
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [message, setMessage] = useState("");
  const [snackbarType, setSnackbarType] = useState<AlertType>("success");
  const [isFormChanged, setIsFormChanged] = useState<boolean>(false);
  const [itemData, setItemData] = useState<{
    clonedFromOrderHistoryId: string;
  }>();
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [snackbarDuration, setSnackbarDuration] = useState<number>(4000);

  const { showPrompt, handleConfirmDiscard, handleStay, triggerPrompt } =
    useUnsavedChangesPrompt({
      isFormChanged,
      onDiscard: () => setIsFormChanged(false),
    });

  const handleSnackbar = (type: AlertType, msg: string) => {
    setSnackbarType(type);
    setMessage(msg);
    setShowSnackbar(true);
  };
  useEffect(() => {
    const paramsData = params?.params || [];

    if (hasFetched.current) return;

    const fetchOrderData = async () => {
      setLoading(true);
      setLoadingType("fetch");
      try {
        const reqBody = {
          orderHistoryId: paramsData[0],
          includeMappingAndDictionary: true,
          includeEncodedData: true,
        };
        const encodedData = encodeURIComponent(JSON.stringify(reqBody));
        const response = await axios.get(
          `/api/order_histories/clone/get?data=${encodedData}`,
        );

        setProductDetails({
          productType: response.data.metadata.productTypeDetails.name,
          orderId: response.data.metadata.orderDetails.itemNumber,
          cfcoVersion: response.data.metadata.lookupVersionDetails.versionName,
          submittedAt: response.data.metadata.orderDetails.submittedAt,
          submittedBy: response.data.orderHistory.userDetails.name,
          submissionHistory:
            response.data.metadata.orderDetails.submissionVersion,
          version: response.data.metadata.orderDetails.version,
        });

        const fields = parseOrderHistoryFieldsFromConfig(
          response.data.dictionary,
          response.data.optionsMap,
          response.data.orderHistory.encodedOrderData.list[0].attributes
            .configurationString,
          response.data.orderHistory.encodedChangedOrderData.mappedSection,
          response.data.orderHistory.encodedChangedOrderData.unmappedSection,
        ).sort((a, b) => a.label.localeCompare(b.label));

        const updatedSystemFields = systemField.map((field) => ({
          ...field,
          value:
            field.key !== undefined
              ? response.data.orderHistory[field.key]
              : "",
        }));

        setOrderFields(fields);
        setSystemFields(updatedSystemFields);
        setPaxTag(response.data.orderHistory.paxTag);
        setItemData({
          clonedFromOrderHistoryId: paramsData[0],
        });
      } catch (error) {
        console.error(error);
        handleSnackbar("error", "Something went wrong");
        router.push("/history");
      } finally {
        setLoading(false);
      }
    };

    hasFetched.current = true;
    fetchOrderData();
  }, [params, router]);

  const handleFieldChange = (key: string, newValue: string) => {
    setIsFormChanged(true);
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

  const handlePaxChange = (value: string) => {
    setIsFormChanged(true);
    setPaxTag(value);
  };

  const handleSuccess = () => {
    setIsSubmitted(true);
    setLoading(false);
    setShowSnackbar(true);
    setMessage("Successfully submitted");
    setSnackbarType("success");
    setSnackbarDuration(4000);
    setTimeout(() => {
      router.push("/history");
    }, 2000);
  };

  const handleError = (error: string) => {
    setLoading(false);
    console.error("Submission failed:", error);
  };

  const handleSubmit = async () => {
    setLoadingType("submit");
    setLoading(true);
    const mapped: Record<string, string> = {};
    const unmapped: Record<string, string> = {};

    orderFields.forEach((order) => {
      if (order.key) {
        const value = order.value || "";
        if (order.source === "mapped") {
          mapped[order.key] = value;
        } else {
          unmapped[order.key] = value;
        }
      }
    });

    const systemFieldsPayload: Record<string, string | number> =
      systemFields.reduce(
        (acc, field) => {
          acc[field.key!] = field.value || "";
          return acc;
        },
        {} as Record<string, string | number>,
      );
    systemFieldsPayload.paxTag = paxTag as string;
    systemFieldsPayload.unitId = +systemFieldsPayload.unitId;

    const payload = {
      ...itemData,
      systemFields: systemFieldsPayload,
      changedOrderData: {
        mappedSection: mapped,
        unmappedSection: unmapped,
      },
    };
    try {
      await axios.post(
        "/api/order_histories/clone/submit",
        JSON.stringify(payload),
      );
      handleSuccess();
    } catch (error) {
      handleError(error as string);
    }
  };

  const handleCancel = () => {
    triggerPrompt("/history");
  };

  const handleOrderFieldChange = (cfKey: string, newValue: string) => {
    setIsFormChanged(true);
    setOrderFields((prev) =>
      prev.map((field) =>
        field.key === cfKey ? { ...field, value: newValue } : field,
      ),
    );
  };

  if (loading && loadingType === "fetch") return <SpinnerLoader open={true} />;

  return (
    <>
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
                  label: "Origin Product",
                  submitted: productDetails.productType,
                  visibleIn: "both",
                },
                {
                  key: "orderId",
                  label: "Item Number (Version)",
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
                  key: "submittedBy",
                  label: "Submitted By",
                  submitted: productDetails.submittedBy,
                  visibleIn: "both",
                },
                {
                  key: "submittedAt",
                  label: "Submitted At",
                  submitted: formatDateTimeMMDDYYYY(
                    productDetails.submittedAt ?? "",
                  ),
                  visibleIn: "both",
                },
                {
                  key: "submissionHistory",
                  label: "Submission Version",
                  submitted: productDetails.submissionHistory,
                  visibleIn: "edit",
                },
              ]}
              itemNumber={productDetails.orderId}
            />

            {/* Editable Form */}
            <EditProductOrder
              orderFields={orderFields}
              systemFields={systemFields as FieldItem[]}
              paxTags={paxTag}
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
            disabled={!isFormValid || isSubmitted}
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
      {loading && loadingType === "submit" && (
        <div className="overlay">
          <SpinnerLoader open={true} />
        </div>
      )}
      <CustomSnackbar
        open={showSnackbar}
        onClose={() => setShowSnackbar(false)}
        message={message}
        severity={snackbarType}
        duration={snackbarDuration}
      />
      <ConfirmDialog
        open={showPrompt}
        title="Discard Changes?"
        message="You have unsaved changes. Are you sure you want to discard them?"
        onClose={handleStay}
        onConfirm={handleConfirmDiscard}
        confirmText="Discard"
        cancelText="Continue Editing"
      />
    </>
  );
};

export default withPermission(HistoryClone, Permission.HistoryCloneInsert);
