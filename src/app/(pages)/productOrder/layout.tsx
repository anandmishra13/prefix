"use client";

import React, { useEffect, useState, createContext, useContext } from "react";
import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";

import { Box } from "@mui/material";
import { useProductTypes } from "@/services/productTypes/useProductTypes";
import { SearchContextType } from "@/interfaces";
import Cookies from "js-cookie";
const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const useSearchContext = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearchContext must be used within a SearchProvider");
  }
  return context;
};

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

  const handleSearch = (value: string) => {
    setSearchValue(value);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  return (
    <SearchContext.Provider value={{ searchValue, setSearchValue }}>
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
                  onChange={handleSearchChange}
                  onSearch={handleSearch}
                />
              </Box>
            }
          />

          <main className=" main-content">{children}</main>
        </Box>
      </CommonLayout>
    </SearchContext.Provider>
  );
}
