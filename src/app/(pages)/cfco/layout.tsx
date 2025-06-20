"use client";

import CommonLayout from "@/components/CommonLayout";
import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Icon from "@/components/IconConfig";
import Modal from "@/components/Modal/Modal";
import { Box, Button } from "@mui/material";
import React, { useState } from "react";
import dropdownOptions from "@/dummy_data/dropdown_options.json";
const bioReactorOption = { value: "bio-reactor", label: "Bio Reactor" };
const abOption = { value: "ab", label: "AB(Last upd..)" };

export default function CfcoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(""); // <-- Added state
  const dropDownOptions = dropdownOptions;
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
                Upload New Verpssion
              </Button>

              <CustomSearchBar
                keyword="Identifier"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />

              <CustomDropdown
                allOptions={dropDownOptions}
                defaultOption={bioReactorOption.value}
                width={140}
              />
              <CustomDropdown
                allOptions={dropDownOptions}
                defaultOption={abOption.value}
                width={120}
              />
            </Box>
          }
        />

        <main className="cfco-main-content">{children}</main>

        <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
      </Box>
    </CommonLayout>
  );
}
