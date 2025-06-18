"use client";

import React, { useEffect, useState } from "react";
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

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  defaultOption,
  style,
  width = 200,
}) => {
  const [value, setValue] = useState<string>(defaultOption.value);
  const [options, setOptions] = useState<Option[]>([]);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const apiOptions: Option[] = data.map((user: any) => ({
          value: user.id.toString(),
          label: user.name,
        }));

        setOptions([defaultOption, ...apiOptions]);
        setValue(defaultOption.value);
      } catch (error) {
        console.error("Error fetching options:", error);
      }
    };

    fetchOptions();
  }, [defaultOption]);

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
