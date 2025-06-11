"use client";

import React from "react";
import { InputBase, Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { styled } from "@mui/system";

// ✅ Styled wrapper box for alignment and border
const SearchContainer = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  border: "1px solid #CBD5E1", // Light grey border
  borderRadius: "12px",
  padding: "4px 12px",
  backgroundColor: "white",
  minWidth: 200,
}));

// ✅ Styled input
const StyledInput = styled(InputBase)(() => ({
  marginLeft: 8,
  flex: 1,
  fontSize: 14,
  color: "#475569",
  "&::placeholder": {
    color: "#94A3B8",
    opacity: 1,
  },
}));

const CustomSearchBar: React.FC<{
  placeholder?: string;
  onSearch?: (value: string) => void;
}> = ({ placeholder = "Search...", onSearch }) => {
  const [value, setValue] = React.useState("");

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onSearch) {
      onSearch(value);
    }
  };

  return (
    <SearchContainer>
      <SearchIcon sx={{ color: "#94A3B8", fontSize: 20 }} />
      <StyledInput
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyPress={handleKeyPress}
        inputProps={{ "aria-label": "search" }}
      />
    </SearchContainer>
  );
};

export default CustomSearchBar;
