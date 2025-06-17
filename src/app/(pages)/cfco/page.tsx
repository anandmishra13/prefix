"use client";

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
