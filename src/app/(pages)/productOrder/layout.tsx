"use client";

import React, { useState } from "react";
import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/navbars/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";
import { Box } from "@mui/material";
import { usePathname } from "next/navigation";
import styles from "@/app/(pages)/productOrder/productOrder.module.scss";

export default function ProductOrderLayout({
  children,
}: {
  children: React.ReactNode;
  modal?: React.ReactNode;
}) {
  const [searchValue, setSearchValue] = useState("");

  const pathname = usePathname();
  const showRightSection = pathname === "/productOrder";

  return (
    <Box className={styles.productOrderLayout}>
      <SubNav
        rightSection={
          showRightSection ? (
            <Box className={styles.productOrderSubnavRight}>
              <Icon name="refresh" size={18} />

              <Box
                position="relative"
                display="inline-flex"
                alignItems="center"
              >
                <CustomDropdown width={130} />
              </Box>

              <CustomSearchBar
                keyword="Order ID"
                value={searchValue}
                sx={{ paddingRight: "0.8rem", width: "50%" }}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </Box>
          ) : null
        }
      />
      <CommonLayout>
        <main
          className={
            showRightSection ? "main-content" : "main-content-deep-nesting"
          }
        >
          {children}
        </main>
      </CommonLayout>
    </Box>
    // </CommonLayout>
  );
}
