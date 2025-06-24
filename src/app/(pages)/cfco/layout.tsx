"use client";

import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";
import Modal from "@/components/Modal/Modal";
import { Box, Button } from "@mui/material";
import React, { useState, useEffect } from "react";

export default function CfcoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [productTypeId, setProductTypeId] = useState<string>("");

  useEffect(() => {
    console.log("Selected productTypeId:", productTypeId);
  }, [productTypeId]);

  return (
    <CommonLayout>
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
              />

              <CustomDropdown width={180} onChange={setProductTypeId} />
              <CustomDropdown width={180} fetchVersions={true} />
            </Box>
          }
        />

        <main className="main-content">
          {React.isValidElement(children)
            ? React.cloneElement(
                children as React.ReactElement<Record<string, unknown>>,
                { productTypeId },
              )
            : children}
        </main>

        <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
      </Box>
    </CommonLayout>
  );
}
