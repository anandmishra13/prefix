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
  isHistory?: boolean;
}

const SubNav: React.FC<SubNavProps> = ({ rightSection, isHistory }) => (
  <Box
    className="subnav-container"
    sx={{ top: isHistory ? "12vh !important" : "14vh" }}
  >
    <DynamicBreadcrumbs />
    {rightSection && <Box className="subnav-right-section">{rightSection}</Box>}
  </Box>
);

export default SubNav;
