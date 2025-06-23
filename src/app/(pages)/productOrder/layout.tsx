// ProductOrderLayout.tsx
"use client";

import React, { useState } from "react";
import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";
import dropdownOptions from "@/dummy_data/dropdown_options.json";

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
  const bioReactorOption = { value: "bio-reactor", label: "Bio Reactor" };
  const dropDownOptions = dropdownOptions;
  return (
    <ProductTypeProvider>
      <CommonLayout>
        <Box className="product-order-layout">
          <SubNav
            rightSection={
              <Box className="product-order-subnav-right">
                <Icon name="refresh" size={20} />
                <CustomDropdown
                  defaultOption={bioReactorOption.value}
                  allOptions={dropDownOptions}
                />
                <CustomSearchBar
                  keyword="Order ID"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
              </Box>
            }
          />
          <main className=" main-content">{children}</main>
        </Box>
      </CommonLayout>
    </ProductTypeProvider>
  );
}
