"use client";

import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";
import Modal from "@/components/Modal/Modal";
import { Box, Button } from "@mui/material";
import React, { useState } from "react";

export default function CfcoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(""); // <-- Added state
  return (
    <Box className="cfco-layout-container">
      <SubNav
        rightSection={
          <Box className="cfco-subnav-right">
            <Button
              variant="contained"
              startIcon={<Icon name="add" size={15} />}
              onClick={() => setModalOpen(true)}
              className="cfco-upload-btn"
            >
              Upload New Version
            </Button>

            <CustomSearchBar
              keyword="Identifier"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              sx={{ width: "20%", paddingInline: "0.7rem" }}
            />

            <CustomDropdown width={100} />
            <CustomDropdown width={100} fetchVersions={true} />
          </Box>
        }
      />
      <CommonLayout>
        <main className="main-content">{children}</main>

        <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
      </CommonLayout>
    </Box>
  );
}
