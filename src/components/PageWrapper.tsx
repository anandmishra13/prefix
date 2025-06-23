"use client";

import { Box } from "@mui/material";
import { ReactNode } from "react";

interface PageContentWrapperProps {
  children: ReactNode;
}

export default function PageContentWrapper({
  children,
}: PageContentWrapperProps) {
  return (
    <Box
      component="main"
      sx={{
        // mt: "3rem",
        mb: "1rem",
        overflow: "hidden",
        p: 1,
        position: "relative",
      }}
    >
      {children}
    </Box>
  );
}
