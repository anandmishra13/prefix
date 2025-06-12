"use client";

import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import AddIcon from "@mui/icons-material/Add";
import { Box, Button } from "@mui/material";
// import { useAppDispatch, useAppSelector } from "@/app/hooks/reduxHooks";
// import {
//   setCFList,
//   setUploadedCfList,
//   setVersion,
//   toggleComparisonPopup,
//   updateWithUploadedData,
// } from "@/features/cfco/cfcoSlice";

import React from "react";

export default function Cfco() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        padding: "24px",
        gap: "20px",
      }}
    >
      <SubNav
        rightSection={
          <>
            <Button variant="contained" startIcon={<AddIcon />}>
              Upload New Version
            </Button>
            <CustomDropdown />
            <CustomSearchBar keyword="Identifier" />
            <CustomDropdown />
          </>
        }
      />

      <h1>CF-CO Test Page</h1>
    </Box>
  );
}
