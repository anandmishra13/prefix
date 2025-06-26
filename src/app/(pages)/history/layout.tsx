"use client";

import React, {
  cloneElement,
  isValidElement,
  ReactElement,
  useState,
} from "react";
import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import { usePathname } from "next/navigation";

type HistoryChildProps = {
  searchValue: string;
};

export default function HistoryLayout({
  children,
}: {
  children: ReactElement<HistoryChildProps>;
  modal?: React.ReactNode;
}) {
  const [searchValue, setSearchValue] = useState("");
  const pathname = usePathname();
  const showRightSection = pathname === "/history";
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    console.log("value", value);
    setSearchValue(value);
  };

  return (
    <CommonLayout>
      <SubNav
        isHistory={true}
        rightSection={
          showRightSection ? (
            <>
              <CustomDropdown />
              <CustomSearchBar
                keyword="Order history"
                value={searchValue}
                sx={{ paddingInline: "0.7rem" }}
                onChange={(e) => handleChange(e)}
              />
            </>
          ) : null
        }
      />
      <div>
        {" "}
        {isValidElement(children)
          ? cloneElement(children, { searchValue })
          : children}
      </div>
    </CommonLayout>
  );
}
