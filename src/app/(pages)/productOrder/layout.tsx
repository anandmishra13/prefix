"use client";

import React, {
  cloneElement,
  isValidElement,
  ReactElement,
  useEffect,
  useState,
} from "react";
import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/navbars/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import { Box, Menu, IconButton } from "@mui/material";
import { usePathname } from "next/navigation";
import styles from "@/app/(pages)/productOrder/productOrder.module.scss";
import { useDispatch } from "react-redux";
import { setSearchQuery } from "@/app/store/searchSlice";
import FilterListIcon from "@mui/icons-material/FilterList";

type ProductOrdersChildProps = {
  searchValue: string;
};

export default function ProductOrderLayout({
  children,
}: {
  children: ReactElement<ProductOrdersChildProps>;
  modal?: React.ReactNode;
}) {
  const pathname = usePathname();
  const showRightSection = pathname === "/productOrder";
  const [searchValue, setSearchValue] = useState("");
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  useEffect(() => {
    dispatch(setSearchQuery(""));
    setSearchValue("");
  }, [pathname, dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
  };

  const onSearch = (event: string) => {
    const trimmed = event.trim();
    dispatch(setSearchQuery(trimmed));
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box className={styles.productOrderLayout}>
      <SubNav
        rightSection={
          showRightSection ? (
            <>
              <Box
                sx={{
                  alignItems: "center",
                  gap: 1,
                  width: "100%",
                  justifyContent: "flex-end",
                  "@media (max-width: 900px)": {
                    display: "none",
                  },
                  "@media (min-width: 901px)": {
                    display: "flex",
                  },
                }}
              >
                <CustomDropdown />
                <CustomSearchBar
                  keyword="item number"
                  value={searchValue}
                  onSearch={onSearch}
                  sx={{ paddingInline: "0.7rem" }}
                  onChange={(e) => handleChange(e)}
                />
              </Box>
              <Box
                sx={{
                  "@media (max-width: 900px)": {
                    display: "block",
                  },
                  "@media (min-width: 901px)": {
                    display: "none",
                  },
                }}
              >
                <IconButton onClick={handleMenuClick}>
                  <FilterListIcon />
                </IconButton>

                <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
                  <Box
                    sx={{
                      padding: "14px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "20px",
                    }}
                  >
                    <CustomDropdown />
                    <CustomSearchBar
                      keyword="Order ID"
                      value={searchValue}
                      onSearch={onSearch}
                      sx={{ paddingInline: "0.7rem", width: "100%" }}
                      onChange={(e) => handleChange(e)}
                    />
                  </Box>
                </Menu>
              </Box>
            </>
          ) : null
        }
      />
      <CommonLayout>
        <main
          className={
            showRightSection
              ? "main-content-productOrder"
              : "main-content-deep-nesting"
          }
        >
          {isValidElement(children)
            ? cloneElement(children, { searchValue })
            : children}
        </main>
      </CommonLayout>
    </Box>
    // </CommonLayout>
  );
}
