import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";

import { Box } from "@mui/material";
import React from "react";

export default function ProductOrderLayout({
  children,
}: {
  children: React.ReactNode;
  modal?: React.ReactNode;
}) {
  const bioReactorOption = { value: "bio-reactor", label: "Bio Reactor" };

  return (
    <Box className="product-order-layout">
      <SubNav
        rightSection={
          <Box className="product-order-subnav-right">
            <Icon name="refresh" size={20} />
            <CustomDropdown defaultOption={bioReactorOption} />
            <CustomSearchBar keyword="Order ID" />
          </Box>
        }
      />
      <main className="product-order-main">{children}</main>
    </Box>
  );
}
