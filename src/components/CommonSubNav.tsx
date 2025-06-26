"use client";

import React, { ReactNode } from "react";
import dynamic from "next/dynamic";
import { Box } from "@mui/material";
import BreadcrumbSkeleton from "@/components/BreadCrumbSkeleton";

const DynamicBreadcrumbs = dynamic(
  () => import("@/components/DynamicBreadCrumbs"),
  {
    ssr: false,
    loading: () => <BreadcrumbSkeleton />,
  },
);

interface SubNavProps {
  rightSection?: ReactNode;
}

const SubNav: React.FC<SubNavProps> = ({ rightSection }) => (
  <Box className="subnav-container" sx={{ top: "4rem !important" }}>
    <DynamicBreadcrumbs />
    {rightSection && <Box className="subnav-right-section">{rightSection}</Box>}
  </Box>
);

export default SubNav;
