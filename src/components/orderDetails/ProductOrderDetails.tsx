"use client";
import React, { useState } from "react";
import { Box, Divider, IconButton, Typography } from "@mui/material";
import { Props } from "@/interfaces/order";
import SubmissionHistoryPopup from "../Modal/SubmissionHistory";
import { Submission } from "@/interfaces/submissionhistory";
import submissionData from "@/dummy_data/submission-data.json";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const ProductDetails: React.FC<Props> = ({ productDetails, mode }) => {
  const [open, setOpen] = useState(false);
  const submissions: Submission[] = submissionData;

  const filteredFields = productDetails.filter((field) => {
    return (
      field.visibleIn === "both" ||
      field.visibleIn === mode || // mode = "edit" or "view"
      !field.visibleIn // fallback to show if not defined
    );
  });

  return (
    <Box p={2} sx={{ backgroundColor: "white", borderRadius: 2 }}>
      <Typography gutterBottom fontSize="1rem">
        Product Details
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
          px: 2,
        }}
      >
        {filteredFields.map((field) => (
          <Box key={field.key}>
            <Typography
              variant="subtitle2"
              fontSize="0.7rem"
              color="text.secondary"
            >
              {field.label}
            </Typography>

            <Typography
              fontSize="0.75rem"
              color={
                field.original && field.original !== field.submitted
                  ? "primary"
                  : "textPrimary"
              }
            >
              {field.submitted}
            </Typography>
            {field.original && field.original !== field.submitted && (
              <Typography
                variant="caption"
                color="text.secondary"
                fontSize="0.65rem"
              >
                Original: {field.original}
              </Typography>
            )}
          </Box>
        ))}

        <IconButton
          onClick={() => setOpen(true)}
          sx={{ color: "#0288D1" }} // MUI blue[600] or customize
          aria-label="View Submission History"
        >
          <InfoOutlinedIcon />
        </IconButton>
      </Box>

      <SubmissionHistoryPopup
        open={open}
        onClose={() => setOpen(false)}
        submissions={submissions}
      />
    </Box>
  );
};

export default ProductDetails;
