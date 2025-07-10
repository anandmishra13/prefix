"use client";

// import SubNav from "@/components/CommonSubNav";
// import CustomDropdown from "@/components/customDropdown";
// import CustomSearchBar from "@/components/CustomSearchBar";
// import AddIcon from "@mui/icons-material/Add";
// import { Box, Button } from "@mui/material";
// import { useAppDispatch, useAppSelector } from "@/app/hooks/reduxHooks";
// import {
//   setCFList,
//   setUploadedCfList,
//   setVersion,
//   toggleComparisonPopup,
//   updateWithUploadedData,
// } from "@/features/cfco/cfcoSlice";

import React, { useCallback, useEffect, useState } from "react";
import PageContentWrapper from "@/components/PageWrapper";
import { useAppSelector } from "@/app/hooks/reduxHooks";
import CFCOExpandableTable from "@/components/CfCoTable";
import { fetchCfcoEntries } from "@/services/cfco/fetchCfcoEntries";
import { populateCfcoData } from "@/services/cfco/populateCfcoData";
import { CFData } from "@/interfaces/cfco";
import CommonLayout from "@/components/CommonLayout";

export default function Cfco() {
  const productTypeId = useAppSelector(
    (state) => state.productType.productTypeId,
  );

  const versionId = useAppSelector((state) => state.productType.VersionId);
  const isFileUpdated = useAppSelector(
    (state) => state.productType.isVersionUpdated,
  );
  const triggeredBy = useAppSelector((state) => state.productType.triggeredBy);

  const [cfcoData, setCfcoData] = useState<CFData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Extracted fetch logic into a function
  const fetchAndSetCfcoData = useCallback(async () => {
    if (!productTypeId) {
      setCfcoData([]);
      setError(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const rawList = await fetchCfcoEntries(
        triggeredBy === "productType" ? productTypeId : undefined,
        triggeredBy === "version" ? versionId : undefined,
      );
      const mapped = populateCfcoData(rawList);
      setCfcoData(mapped);
    } catch (err: unknown) {
      if (
        err &&
        typeof err === "object" &&
        "message" in err &&
        typeof (err as { message?: unknown }).message === "string"
      ) {
        setError((err as { message: string }).message);
      } else {
        setError("Unknown error");
      }
    } finally {
      setLoading(false);
    }
  }, [productTypeId, versionId, triggeredBy]);

  // Triggering on productTypeId change
  useEffect(() => {
    fetchAndSetCfcoData();
  }, [fetchAndSetCfcoData]);

  // Triggering if new file was uploaded successfully
  useEffect(() => {
    if (isFileUpdated) {
      fetchAndSetCfcoData();
    }
  }, [isFileUpdated, fetchAndSetCfcoData]);
  return (
    <PageContentWrapper>
      <CommonLayout>
        <CFCOExpandableTable data={cfcoData} error={error} loading={loading} />
      </CommonLayout>
    </PageContentWrapper>
  );
}
