"use client";

import React, { useState } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  SelectChangeEvent,
  OutlinedInput,
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { styled } from "@mui/system";

// ✅ Styled OutlinedInput to remove border and keep shape
const CustomOutlinedInput = styled(OutlinedInput)(() => ({
  borderRadius: 12,
  backgroundColor: "white",
  fontSize: 14,
  color: "#475569",
  "& .MuiOutlinedInput-notchedOutline": {
    border: "1px solid #CBD5E1",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#94A3B8",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#64748B",
  },
  padding: "4px 8px",
}));

const CustomDropdown: React.FC = () => {
  const [value, setValue] = useState<string>("bio");

  const handleChange = (event: SelectChangeEvent<string>) => {
    setValue(event.target.value);
  };

  return (
    <FormControl size="small">
      <Select
        value={value}
        onChange={handleChange}
        input={<CustomOutlinedInput />}
        IconComponent={ArrowDropDownIcon}
        displayEmpty
        inputProps={{ "aria-label": "Select Item" }}
        sx={{
          minWidth: 150,
          "& .MuiSelect-select": {
            display: "flex",
            alignItems: "center",
            padding: "6px 8px",
          },
        }}
      >
        <MenuItem value="bio">Bio Reactor</MenuItem>
        <MenuItem value="chem">Chemical Plant</MenuItem>
        <MenuItem value="power">Power Grid</MenuItem>
      </Select>
    </FormControl>
  );
};

export default CustomDropdown;
