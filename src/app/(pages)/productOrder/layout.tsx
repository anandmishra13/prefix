"use client";

import React, { useEffect, useState } from "react";
import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";

import { Box } from "@mui/material";
import { ProductTypeProvider } from "@/context/ProductTypeContext";
import { useProductTypes } from "@/services/productTypes/useProductTypes";
import Cookies from "js-cookie";

export default function ProductOrderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [searchValue, setSearchValue] = useState("");
  const [defaultProductType, setDefaultProductType] = useState<
    string | undefined
  >(undefined);

  const { productTypeOptions } = useProductTypes(defaultProductType);

  // Read cookie once on mount
  useEffect(() => {
    const cookieValue = Cookies.get("productType");
    if (cookieValue) {
      setDefaultProductType(cookieValue);
    }
  }, []);

  return (
    <ProductTypeProvider>
      <CommonLayout>
        <Box className="product-order-layout">
          <SubNav
            rightSection={
              <Box
                className="product-order-subnav-right"
                display="flex"
                alignItems="center"
                gap={2}
              >
                <Icon name="refresh" size={20} />

                <Box
                  position="relative"
                  display="inline-flex"
                  alignItems="center"
                >
                  <CustomDropdown
                    defaultOption={defaultProductType ?? ""}
                    allOptions={productTypeOptions}
                  />
                </Box>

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
