"use client";
import React, { useState } from "react";
import { Box, Divider, IconButton, Tooltip, Typography } from "@mui/material";
import { Props } from "@/interfaces/order";
import SubmissionHistoryPopup from "../Modal/SubmissionHistory";

import Icon from "../IconConfig";
import { fetchsubmissionVersion } from "@/services/history/history.service";
import { submissionHistory } from "@/app/(pages)/productOrder/interface";
import SpinnerLoader from "../SpinnerLoader";

const ProductDetails: React.FC<Props> = ({
  productDetails,
  mode,
  itemNumber = "",
}) => {
  const [open, setOpen] = useState(false);
  const [submissionsHistory, setSubmissionsHistory] = useState<
    submissionHistory[]
  >([]);
  const [loader, setLoader] = useState<boolean>();
  const orderID = itemNumber;
  // const submissionsHistory;

  const handleOpen = async () => {
    if (submissionsHistory.length === 0) {
      setLoader(true);
      const historyData = await fetchsubmissionVersion(orderID);
      setLoader(false);
      setSubmissionsHistory(historyData);
    }
    setOpen(true);
  };

  const filteredFields = productDetails.filter((field) => {
    return (
      field.visibleIn === "both" ||
      field.visibleIn === mode || // mode = "edit" or "view"
      !field.visibleIn // fallback to show if not defined
    );
  });

  if (loader) return <SpinnerLoader open={true} />;

  return (
    <Box p={2} sx={{ backgroundColor: "white", borderRadius: 2 }}>
      <Typography gutterBottom fontSize="1rem" fontWeight={"600"}>
        Product Details
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
          px: 2,
        }}
      >
        {filteredFields.map((field) => (
          <Box
            key={field.key}
            sx={{
              minWidth: mode === "view" ? "22vw" : "", // optional minimum width
            }}
          >
            <Typography
              variant="subtitle2"
              fontSize="0.9rem"
              color="text.secondary"
            >
              {field.label}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Typography
                fontSize="0.9rem"
                color={
                  field.original && field.original !== field.submitted
                    ? "primary"
                    : "textPrimary"
                }
              >
                {field.submitted}
              </Typography>

              {(field.label === "Submission History" ||
                field.label === "Submission Version") && (
                <>
                  {field.submitted === "00 Times Submitted" ? (
                    <Tooltip title="No submitted history present">
                      <Box
                        sx={{
                          color: "#ccc",
                          cursor: "not-allowed",
                        }}
                      >
                        <IconButton disabled aria-label="No Submission History">
                          <Icon name="view" size={15} />
                        </IconButton>
                      </Box>
                    </Tooltip>
                  ) : (
                    <Tooltip
                      title={
                        field.label === "Submission Version"
                          ? "Submission History"
                          : ""
                      }
                    >
                      <IconButton
                        onClick={handleOpen}
                        sx={{ color: "#0288D1" }}
                        aria-label="View Submission History"
                      >
                        <Icon name="view" size={15} />
                      </IconButton>
                    </Tooltip>
                  )}
                </>
              )}
            </Box>
            {field.original && field.original !== field.submitted && (
              <Typography
                variant="caption"
                color="text.secondary"
                fontSize="0.9rem"
              >
                Original: {field.original}
              </Typography>
            )}
          </Box>
        ))}
      </Box>

      <SubmissionHistoryPopup
        open={open}
        onClose={() => setOpen(false)}
        submissionsHistory={submissionsHistory}
      />
    </Box>
  );
};

export default ProductDetails;
