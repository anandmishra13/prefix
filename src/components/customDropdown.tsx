"use client";

import React, { useState } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  OutlinedInput,
  SelectChangeEvent,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { CustomDropdownProps, Option } from "@/interfaces/dropDown";
import "@/styles/globals.scss";
import { toLabel } from "@/utils/app/fontformatters/tolabel";

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  defaultOption,
  allOptions,
  style,
  width = 200,
}) => {
  const defaultOptionObj = {
    label: toLabel(defaultOption),
    value: defaultOption,
  };

  const [value, setValue] = useState<string>(defaultOption);
  const [options, setOptions] = useState<Option[]>([
    defaultOptionObj,
    ...allOptions,
  ]);

  const handleChange = (event: SelectChangeEvent<string>) => {
    setValue(event.target.value);
  };

  return (
    <FormControl size="small" style={{ minWidth: width, ...style }}>
      <Select
        value={value}
        onChange={handleChange}
        input={
          <OutlinedInput notched={false} classes={{ root: "custom-select" }} />
        }
        IconComponent={() => <ExpandMoreIcon className="custom-select-icon" />}
        displayEmpty
        inputProps={{
          "aria-label": "Select Item",
          classes: { root: "custom-select-text" },
        }}
        MenuProps={{
          PaperProps: {
            className: "custom-select-menu",
          },
        }}
      >
        {options.map(({ value, label }) => (
          <MenuItem key={value} value={value}>
            {label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default CustomDropdown;
