"use client";

import React from "react";
import { InputBase, Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { styled } from "@mui/system";

const SearchContainer = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  border: "1px solid #D0D5DD",
  borderRadius: 8,
  paddingLeft: "8px",
  backgroundColor: "white",
  width: 267,
  height: 40,
}));

const StyledInput = styled(InputBase)(() => ({
  marginLeft: 8,
  flex: 1,
  fontSize: "16px",
  fontFamily: '"Inter", sans-serif',
  fontWeight: 500,
  lineHeight: "24px",
  "& input": {
    color: "#667085",
    fontFamily: '"Inter", sans-serif',
    fontWeight: 500,
    fontSize: "16px",
    lineHeight: "24px",
    "&::placeholder": {
      color: "#667085",
      opacity: 1,
    },
  },
}));

type CustomSearchBarProps = {
  keyword?: string;
  onSearch?: (value: string) => void;
};

const CustomSearchBar: React.FC<CustomSearchBarProps> = ({
  keyword = "",
  onSearch,
}) => {
  const [value, setValue] = React.useState("");

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onSearch) {
      onSearch(value);
    }
  };

  const placeholderText = keyword ? `Search ${keyword}` : "Search";
  console.log(keyword)
  return (
    <SearchContainer>
      <SearchIcon sx={{ color: "#94A3B8", fontSize: 20 }} />
      <StyledInput
        placeholder={placeholderText}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyPress={handleKeyPress}
        inputProps={{ "aria-label": `search-${keyword?.toLowerCase() || ""}` }}
      />
    </SearchContainer>
  );
};

export default CustomSearchBar;
