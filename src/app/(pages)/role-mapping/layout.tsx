"use client";

import React from "react";
import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import { Box } from "@mui/material";

export default function RoleMappingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CommonLayout>
      <Box className="product-order-layout">
        <SubNav />
        <main className="product-order-main" style={{ marginTop: "2.5rem" }}>
          {children}
        </main>
      </Box>
    </CommonLayout>
  );
}
