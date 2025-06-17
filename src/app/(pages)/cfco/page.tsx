"use client";

// import SubNav from "@/components/CommonSubNav";
// import CustomDropdown from "@/components/customDropdown";
// import CustomSearchBar from "@/components/CustomSearchBar";
// import AddIcon from "@mui/icons-material/Add";
// import { Box, Button } from "@mui/material";
import CFCOExpandableTable from "@/components/CfCoTable";
import PageContentWrapper from "@/components/PageWrapper";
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
       <PageContentWrapper>
        <CFCOExpandableTable />
      </PageContentWrapper>
  );
}
