"use client";

import PageContentWrapper from "@/components/PageWrapper";
import HistoryTable from "./components/historyTable";
import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import { useState } from "react";
import styles from "./history.module.scss";

export default function HistoryPage() {
  const [searchValue, setSearchValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    console.log("value", value);
    setSearchValue(value);
  };

  return (
    <>
      <SubNav
        rightSection={
          <>
            <CustomDropdown />
            <CustomSearchBar
              keyword="Order history"
              value={searchValue}
              onChange={(e) => handleChange(e)}
            />
          </>
        }
      />
      <PageContentWrapper>
        <div className={styles.tableWrapper}>
          <HistoryTable search={searchValue} />
        </div>
      </PageContentWrapper>
    </>
  );
}
