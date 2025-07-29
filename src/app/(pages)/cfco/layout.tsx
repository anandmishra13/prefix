"use client";

import SubNav from "@/components/navbars/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";
import UploadMasterDataModal from "./components/UploadMasterDataModal";
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  clearCFCOSearchQuery,
  setCFCOSearchQuery,
} from "@/app/store/cfcoSearchSlice";
import { usePathname } from "next/navigation";
import { withPermission } from "@/lib/withPermission";
import { Permission } from "@/constants/app/permissions";
import FilterListIcon from "@mui/icons-material/FilterList";
import { Box, Button, Menu, IconButton } from "@mui/material";

function CfcoLayout({ children }: { children: React.ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [productTypeId, setProductTypeId] = useState<string>("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  useEffect(() => {}, [productTypeId]);

  const pathname = usePathname();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(clearCFCOSearchQuery());
  }, [dispatch, pathname]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
  };

  const onSearch = (event: string) => {
    const trimmed = event.trim();
    dispatch(setCFCOSearchQuery(trimmed));
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box className="cfco-layout-container">
      <SubNav
        rightSection={
          <Box className="cfco-subnav-right">
            {/* Desktop View - Hidden on mobile */}
            <Box
              sx={{
                alignItems: "center",
                gap: 1,
                width: "100%",
                justifyContent: "flex-end",
                "@media (max-width: 1070px)": {
                  display: "none",
                },
                "@media (min-width: 1071px)": {
                  display: "flex",
                },
              }}
            >
              <Button
                variant="contained"
                startIcon={<Icon name="add" size={15} />}
                onClick={() => setModalOpen(true)}
                className="cfco-upload-btn"
              >
                Upload New Version
              </Button>
              <CustomSearchBar
                keyword=""
                value={searchValue}
                onSearch={onSearch}
                onChange={handleChange}
                sx={{ width: "20%", paddingInline: "0.7rem" }}
              />
              <CustomDropdown width={100} onChange={setProductTypeId} />
              <CustomDropdown width={150} fetchVersions={true} />
            </Box>

            {/* Mobile View - Hidden on desktop */}
            <Box
              sx={{
                "@media (max-width: 1070px)": {
                  display: "block",
                },
                "@media (min-width: 1071px)": {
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
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<Icon name="add" size={15} />}
                    onClick={() => {
                      setModalOpen(true);
                      handleMenuClose();
                    }}
                    className="cfco-upload-btn"
                  >
                    Upload New Version
                  </Button>
                  <CustomSearchBar
                    keyword=""
                    value={searchValue}
                    onSearch={onSearch}
                    onChange={handleChange}
                    sx={{ width: "100%" }}
                  />
                  <CustomDropdown onChange={setProductTypeId} />
                  <CustomDropdown width="100%" fetchVersions={true} />
                </Box>
              </Menu>
            </Box>
          </Box>
        }
      />

      <main
        className="main-content"
        style={{ height: "calc(100vh - 3rem) !important" }}
      >
        {React.isValidElement(children)
          ? React.cloneElement(
              children as React.ReactElement<Record<string, unknown>>,
              { productTypeId },
            )
          : children}
      </main>

      <UploadMasterDataModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
      {/* </CommonLayout> */}
    </Box>
  );
}

export default withPermission(CfcoLayout, Permission.CfCoRead);
