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
import "@/styles/globals.scss";
import { toLabel } from "@/utils/app/fontformatters/tolabel";
import { CustomDropdownProps } from "@/interfaces/dropDown";
import { useAppDispatch } from "@/app/hooks/reduxHooks";
import {
  setProductTypeCode,
  setProductTypeName,
} from "@/features/productType/productTypeSlice";

interface Option {
  value: string;
  label: string;
  productTypeCode?: string;
}

interface ApiProductType {
  id: string;
  name: string;
  isActive?: boolean;
  productTypeCode?: string;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  style,
  width = 200,
  originProduct,
  allOptions,
  defaultOption,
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
  const dispatch = useAppDispatch();

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const requestBody = {
          filters: { productTypeCode: originProduct },
          includeFields: {
            productTypes: ["id", "name", "isActive", "productTypeCode"],
            users: ["name", "azureUserId"],
          },
          sortBy: "updatedAt",
          orderBy: "desc",
          includeUserDetails: true,
          maxPageLimit: true,
          pageLimit: 1,
          page: 1,
        };

        const encodedData = encodeURIComponent(JSON.stringify(requestBody));
        const res = await fetch(`/api/product_types/list?data=${encodedData}`);
        const responseData = await res.json();

        if (!res.ok) throw new Error("Failed to fetch product types");

        const productTypes: ApiProductType[] = responseData?.list || [];

        const apiOptions: Option[] = productTypes.map((type) => ({
          value: type.id,
          label: type.name,
          productTypeCode: type.productTypeCode,
        }));

        setOptions(apiOptions);
        if (apiOptions.length > 0) {
          setValue(apiOptions[0].value);
          dispatch(setProductTypeCode(apiOptions[0].productTypeCode || ""));
          dispatch(setProductTypeName(apiOptions[0].label || ""));
        }
      } catch (error) {
        console.error("Error fetching product types:", error);
      }
    };

    fetchOptions();
  }, [originProduct, dispatch]);

  const handleChange = (event: SelectChangeEvent<string>) => {
    const selected = options.find((opt) => opt.value === event.target.value);
    if (selected) {
      setValue(selected.value);
      dispatch(setProductTypeCode(selected.productTypeCode || ""));
      dispatch(setProductTypeName(selected.label || ""));
    }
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
        inputProps={{
          "aria-label": "Select Product Type",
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
