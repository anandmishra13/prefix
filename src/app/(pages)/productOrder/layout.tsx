"use client";

import React, { useState } from "react";
import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";

import { Box } from "@mui/material";

export default function ProductOrderLayout({
  children,
}: {
  children: React.ReactNode;
  modal?: React.ReactNode;
}) {
  const [searchValue, setSearchValue] = useState("");
  const bioReactorOption = { value: "bio-reactor", label: "Bio Reactor" };

  return (
    <CommonLayout>
      <Box className="product-order-layout">
        <SubNav
          rightSection={
            <Box className="product-order-subnav-right">
              <Icon name="refresh" size={20} />
              <CustomDropdown defaultOption={bioReactorOption} />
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
  );
}
