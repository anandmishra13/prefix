"use client";

import React, { useState } from "react";
import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";
import { Box } from "@mui/material";

export default function RoleMappingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [searchValue, setSearchValue] = useState("");

  return (
    <CommonLayout>
      <Box className="product-order-layout">
        <SubNav />
        <main className="product-order-main">{children}</main>
      </Box>
    </CommonLayout>
  );
}
