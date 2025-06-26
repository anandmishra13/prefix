"use client";

import PageContentWrapper from "@/components/PageWrapper";
import ProductOrdersTable from "./components/ProductOrdersTable";
import SubNav from "@/components/navbars/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import { useState } from "react";
import styles from "./productOrders.module.scss";

export default function ProductOrderPage() {
  const [searchValue, setSearchValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleSearch = () => {
    setSearchQuery(searchValue);
  };

  return (
    <>
      <SubNav
        rightSection={
          <>
            <CustomDropdown />
            <CustomSearchBar
              keyword="Order ID"
              value={searchValue}
              onChange={handleChange}
              onSearch={handleSearch}
            />
          </>
        }
      />
      <PageContentWrapper>
        <div className={styles.tableWrapper}>
          <ProductOrdersTable search={searchQuery} />
        </div>
      </PageContentWrapper>
    </>
  );
}
