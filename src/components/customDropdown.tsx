"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  FormControl,
  Select,
  MenuItem,
  OutlinedInput,
  SelectChangeEvent,
  FormHelperText,
  CircularProgress,
  Typography,
  Box,
} from "@mui/material";
import { CustomDropdownProps } from "@/interfaces/dropDown";
import { useAppDispatch, useAppSelector } from "@/app/hooks/reduxHooks";
import {
  setProductTypeCode,
  setProductTypeName,
  setProductTypeId,
  setIsVersionUpdated,
  setVersionId,
  setTriggeredBy,
} from "@/features/productType/productTypeSlice";
import { CustomDropdownIcon } from "./customDropdownIcon";
import { fetchLookupVersions, fetchProductTypes } from "@/services/common";
import Cookies from "js-cookie";
import { showError } from "@/utils/common/snackbarUtils";

interface Option {
  value: string;
  label: string;
  productTypeCode?: string;
  subValue?: string;
}

const CustomDropdown: React.FC<
  CustomDropdownProps & {
    fetchVersions?: boolean;
    editPage?: boolean;
    onChange?: (id: string) => void;
    onBlur?: () => void;
    helperText?: string;
    error?: boolean;
  }
> = ({
  style,
  width = 200,
  originProduct,
  allOptions = [],
  defaultOption = "",
  fetchVersions = false,
  editPage = false,
  onChange,
  disabled,
  onBlur,
  helperText,
  error,
}) => {
  const dispatch = useAppDispatch();
  const productTypeId = useAppSelector(
    (state) => state.productType.productTypeId,
  );
  const isVersionUpdated = useAppSelector(
    (state) => state.productType.isVersionUpdated,
  );

  const safeDefaultOption = defaultOption || "";
  const safeAllOptions = allOptions || [];
  const [value, setValue] = useState<string>(safeDefaultOption);
  const [options, setOptions] = useState<Option[]>(
    safeAllOptions.length > 0 ? [...safeAllOptions] : [],
  );

  useEffect(() => {
    if (fetchVersions || safeAllOptions.length) return;

    const cookie = Cookies.get("productType");
    const storedProductType = cookie ? JSON.parse(cookie) : null;

    const fetchTypes = async () => {
      try {
        if (safeAllOptions.length > 0) return;
        const types = await fetchProductTypes(originProduct);
        setOptions(types);

        const selected = storedProductType || types[0];
        setValue(selected.value);
        onChange?.(selected.value);
        dispatch(setProductTypeCode(selected.productTypeCode || ""));
        dispatch(setProductTypeName(selected.label));
        dispatch(setProductTypeId(selected.value));
        Cookies.set("productType", JSON.stringify(selected), { expires: 365 });
      } catch (error) {
        console.error("Error fetching product types:", error);
        const errmsg = error as Error;
        showError(errmsg.message);
      }
    };
    if (safeAllOptions.length <= 0) {
      fetchTypes();
    }
  }, [fetchVersions, originProduct, dispatch, onChange, safeAllOptions.length]);

  const fetchVersionsByType = useCallback(async () => {
    if (!fetchVersions || !productTypeId || safeAllOptions.length > 0) return;

    try {
      const versions = await fetchLookupVersions(productTypeId);
      const cookie = Cookies.get("productType");
      const storedProductType = cookie ? JSON.parse(cookie) : null;

      const mapped: Option[] = versions.map((ver) => ({
        value: ver.id,
        label: ver.versionName,
        subValue: `Created by ${ver.userDetails?.name || "N/A"} <br/> Updated on ${new Date(
          ver.createdAt,
        ).toLocaleDateString("en-US", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        })}`,
      }));

      setOptions(mapped);

      if (mapped.length > 0) {
        setValue(mapped[0].value);
        onChange?.(mapped[0].value);
      }

      if (mapped.length > 0) {
        const first = mapped[0];
        const selectedValue =
          !fetchVersions && storedProductType?.value
            ? storedProductType.value
            : first.value;

        const selectedOption =
          mapped.find((opt) => opt.value === selectedValue) || first;

        setValue(selectedValue);
        onChange?.(selectedValue);

        if (!fetchVersions) {
          dispatch(setProductTypeCode(selectedOption.productTypeCode || ""));
          dispatch(setProductTypeName(selectedOption.label));
          dispatch(setProductTypeId(selectedValue));
        }
      }

      dispatch(setIsVersionUpdated(false)); // reset after successful fetch
    } catch (error) {
      console.error("Error fetching lookup versions:", error);
    }
  }, [
    fetchVersions,
    productTypeId,
    onChange,
    dispatch,
    safeAllOptions?.length,
  ]);

  useEffect(() => {
    fetchVersionsByType();
  }, [fetchVersions, productTypeId, onChange, fetchVersionsByType]);

  useEffect(() => {
    if (isVersionUpdated) {
      fetchVersionsByType(); // resets the flag
    }
  }, [isVersionUpdated, fetchVersionsByType]);

  const handleChange = (event: SelectChangeEvent<string>) => {
    const selected = options.find((opt) => opt.value === event.target.value);
    if (!selected) return;

    setValue(selected.value);
    onChange?.(selected.value);

    if (!safeAllOptions?.length) {
      dispatch(setTriggeredBy(fetchVersions ? "version" : "productType"));
      if (!fetchVersions) {
        dispatch(setProductTypeCode(selected.productTypeCode || ""));
        dispatch(setProductTypeName(selected.label));
        dispatch(setProductTypeId(selected.value));
        Cookies.set("productType", JSON.stringify(selected), { expires: 365 });
      } else {
        dispatch(setVersionId(selected.value));
      }
    }
  };

  return (
    <FormControl
      size="small"
      style={{ width: width, ...style, verticalAlign: "middle" }}
      className="custom-dropdown-form-control"
      error={error}
    >
      <Select
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        disabled={disabled}
        renderValue={(selected) => {
          const selectedOption = options.find((opt) => opt.value === selected);
          return (
            <span className="ellipsis-label" title={selectedOption?.label}>
              {selectedOption?.label || ""}
            </span>
          );
        }}
        input={
          <OutlinedInput
            notched={false}
            classes={{ root: "custom-select" }}
            sx={{
              "& .MuiSelect-select": {
                color: "#475466",
                fontWeight: 600,
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#475466",
              },
            }}
          />
        }
        IconComponent={CustomDropdownIcon}
        inputProps={{
          "aria-label": "Select Product Type",
          classes: { root: "custom-select-text" },
          style: {
            color: "#475466",
            fontWeight: 600,
          },
        }}
        MenuProps={{
          PaperProps: {
            className: "custom-select-menu",
            style: {
              minWidth: fetchVersions ? 250 : editPage ? 420 : width,
              maxWidth: 400,
            },
          },
        }}
      >
        {options.length === 0 ? (
          <MenuItem>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                py: 2,
              }}
            >
              <CircularProgress
                sx={{
                  color: "#00b894",
                  mr: 1,
                }}
                size={20}
              />
              <Typography variant="body2" color="text.secondary">
                Loading...
              </Typography>
            </Box>
          </MenuItem>
        ) : (
          options.map(({ value, label, subValue }) => {
            return (
              <MenuItem
                key={value}
                value={value}
                style={{
                  maxWidth: editPage ? 420 : 320,
                  overflow: "visible",
                  whiteSpace: "normal",
                  textOverflow: "initial",
                  wordBreak: "break-word",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
                title={label}
              >
                <span style={{ fontWeight: fetchVersions ? 500 : 600 }}>
                  {label}
                </span>
                {fetchVersions && subValue && (
                  <span
                    style={{ fontSize: "12px", color: "#6B7280" }}
                    dangerouslySetInnerHTML={{ __html: subValue }}
                  />
                )}
              </MenuItem>
            );
          })
        )}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

export default CustomDropdown;
