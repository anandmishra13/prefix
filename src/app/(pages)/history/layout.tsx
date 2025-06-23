"use client";

import React, { useState } from "react";
import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import dropDownOptions from "@/dummy_data/dropdown_options.json";
export default function HistoryLayout({
  children,
}: {
  children: React.ReactNode;
  modal?: React.ReactNode;
}) {
  const [searchValue, setSearchValue] = useState("");
  const bioReactorOption = { value: "bio-reactor", label: "Bio Reactor" };
  return (
    <CommonLayout>
      <SubNav
        rightSection={
          <>
            <CustomDropdown
              allOptions={dropDownOptions}
              defaultOption={bioReactorOption.value}
            />
            <CustomSearchBar
              keyword="Order history"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </>
        }
      />
      <main className="main-content">{children}</main>
    </CommonLayout>
  );
}
