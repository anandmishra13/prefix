// ProductOrderLayout.tsx
"use client";

import React, { useState } from "react";
import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";
import { Box } from "@mui/material";
import { ProductTypeProvider } from "@/context/ProductTypeContext";

export default function ProductOrderLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal?: React.ReactNode;
}) {
  const [searchValue, setSearchValue] = useState("");

  return (
    <ProductTypeProvider>
      <CommonLayout>
        <Box className="product-order-layout">
          <SubNav
            rightSection={
              <Box className="product-order-subnav-right">
                <Icon name="refresh" size={20} />
                <CustomDropdown />
                <CustomSearchBar
                  keyword="Order ID"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
              </Box>
            }
          />
          <main className="product-order-main">{children}</main>
        </Box>
      </CommonLayout>
    </ProductTypeProvider>
  );
}
