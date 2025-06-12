"use client";

import React, { useState, useEffect } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  SelectChangeEvent,
  OutlinedInput,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "../../src/styles/globals.scss";

type Option = {
  value: string;
  label: string;
};

const CustomDropdown: React.FC = () => {
  const [value, setValue] = useState<string>("");
  const [options, setOptions] = useState<Option[]>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const apiOptions: Option[] = data.map((user: any) => ({
          value: user.id.toString(),
          label: user.name,
        }));

        const combinedOptions: Option[] = [
          { value: "bio-reactor", label: "Bio Reactor" },
          ...apiOptions,
        ];

        setOptions(combinedOptions);
        setValue("bio-reactor");
      })
      .catch((error) => {
        console.error("Error fetching options:", error);
      });
  }, []);

  const handleChange = (event: SelectChangeEvent<string>) => {
    setValue(event.target.value);
  };

  return (
    <FormControl size="small" style={{ minWidth: 200 }}>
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
