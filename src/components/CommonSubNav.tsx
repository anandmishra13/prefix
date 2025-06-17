// components/SubNav.tsx
"use client";

import React, { ReactNode } from "react";
import dynamic from "next/dynamic";
import { Box } from "@mui/material";
import BreadcrumbSkeleton from "./BreadCrumbSkeleton";

const DynamicBreadcrumbs = dynamic(() => import("./DynamicBreadCrumbs"), {
  ssr: false,
  loading: () => <BreadcrumbSkeleton />,
});

interface SubNavProps {
  rightSection?: ReactNode;
}

const SubNav: React.FC<SubNavProps> = ({ rightSection }) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "79%",
        px: 2,
        position: "fixed",
        zIndex: "9999",
      }}
    >
      {/* Left Section: Breadcrumbs */}
      <DynamicBreadcrumbs />

      {/* Right Section: Conditionally Rendered */}
      {rightSection && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 2,
            gap: 1,
          }}
        >
          {rightSection}
        </Box>
      )}
    </Box>
  );
};

export default SubNav;
