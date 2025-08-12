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
  setProductTypeData,
  setVersionData,
  setOriginName,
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
    pax?: boolean;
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
  pax,
}) => {
  const dispatch = useAppDispatch();
  const productTypeId = useAppSelector(
    (state) => state.productType.productTypeId,
  );
  const isVersionUpdated = useAppSelector(
    (state) => state.productType.isVersionUpdated,
  );
  const productTypeData = useAppSelector(
    (state) => state.productType.productTypeData,
  );
  const versionData = useAppSelector((state) => state.productType.versionData);
  const originName = useAppSelector((state) => state.productType.originName);

  const safeDefaultOption = defaultOption || "";
  const safeAllOptions = allOptions || [];
  const [value, setValue] = useState<string>(safeDefaultOption);
  const [options, setOptions] = useState<Option[]>(
    safeAllOptions.length > 0 ? [...safeAllOptions] : [],
  );
  const [isTypeChanged, setIsTypeChanged] = useState<boolean>(false);

  useEffect(() => {
    if (fetchVersions || safeAllOptions.length > 0) return;

    const cookie = Cookies.get("productType");
    const storedProductType = cookie ? JSON.parse(cookie) : null;

    const fetchTypes = async () => {
      try {
        // Prefer redux data if available
        if (productTypeData.length > 0) {
          setOptions(productTypeData);

          // Use value from cookie if possible, else first in redux array
          const selected = storedProductType || productTypeData[0];
          if (selected) {
            setValue(selected.value);
            onChange?.(selected.value);
            dispatch(setProductTypeCode(selected.productTypeCode || ""));
            dispatch(setProductTypeName(selected.label));
            dispatch(setProductTypeId(selected.value));
            Cookies.set("productType", JSON.stringify(selected), {
              expires: 365,
            });
          }
          return;
        }

        // Else, fetch from API
        const types = await fetchProductTypes(originProduct);
        setOptions(types);
        dispatch(setProductTypeData(types)); // Use correct case for your action

        const selected = storedProductType || types[0];
        if (selected) {
          setValue(selected.value);
          onChange?.(selected.value);
          dispatch(setProductTypeCode(selected.productTypeCode || ""));
          dispatch(setProductTypeName(selected.label));
          dispatch(setProductTypeId(selected.value));
          Cookies.set("productType", JSON.stringify(selected), {
            expires: 365,
          });
        }
      } catch (error) {
        console.error("Error fetching product types:", error);
        const errmsg = error as Error;
        showError(errmsg.message);
      }
    };

    fetchTypes();
  }, [
    fetchVersions,
    originProduct,
    dispatch,
    onChange,
    safeAllOptions.length,
    productTypeData, // this should be in deps to react to redux changes
  ]);

  const fetchVersionsByType = useCallback(async () => {
    // Don't run if preconditions are not met
    if (!fetchVersions || !productTypeId || safeAllOptions.length > 0) return;
    // Use versionData from redux if already loaded and not forced to update
    console.log({ versionData, isVersionUpdated });

    if (versionData.length > 0 && !isVersionUpdated && !isTypeChanged) {
      setOptions(versionData);

      // pick first item for default selection, or keep previous logic
      const selected = versionData[0];
      if (selected) {
        setValue(selected.value);
        onChange?.(selected.value);
      }
      return; // Don't fetch from API
    }

    // Else, fetch from API because it's either not loaded or needs update
    try {
      const versions = await fetchLookupVersions(productTypeId);
      const cookie = Cookies.get("productType");
      const storedProductType = cookie ? JSON.parse(cookie) : null;
      const mapped: Option[] =
        versions && versions.length > 0
          ? versions.map((ver) => ({
              value: ver.id,
              label: ver.versionName,
              subValue: `Created by ${ver.userDetails?.name || "N/A"} <br/> Updated on ${new Date(
                ver.createdAt,
              ).toLocaleDateString("en-US", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
              })}`,
            }))
          : [];

      setOptions(mapped);
      dispatch(setVersionData(mapped));
      dispatch(setIsVersionUpdated(false)); // reset the update flag
      setIsTypeChanged(true);
      dispatch(setOriginName(productTypeId));

      if (mapped.length > 0) {
        const first = mapped[0];
        // Use selected from cookie only if not in fetchVersions mode:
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
    setIsTypeChanged(true);
  }, [fetchVersions, productTypeId, onChange, fetchVersionsByType]);

  useEffect(() => {
    if (isVersionUpdated) {
      fetchVersionsByType(); // resets the flag
    }
    if (productTypeId !== originName) {
      dispatch(setVersionData([]));
    }
  }, [isVersionUpdated, fetchVersionsByType, dispatch]);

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

  // clean tag name
  const cleanTagName = (name: string): string => {
    const prefix = "refs/tags/";

    if (name.startsWith(prefix)) {
      name = name.slice(prefix.length);
    }
    return name;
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
        disabled={disabled ? true : options.length === 0 ? true : false}
        onChange={options.length === 0 ? () => {} : handleChange}
        onBlur={onBlur}
        displayEmpty
        renderValue={(selected) => {
          const selectedOption = options.find((opt) => opt.value === selected);
          return selectedOption ? (
            <span className="ellipsis-label" title={selectedOption.label}>
              {pax ? cleanTagName(selectedOption.label) : selectedOption.label}
            </span>
          ) : (
            <span className="ellipsis-label" style={{ color: "#999" }}>
              No options available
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
                title={pax ? cleanTagName(label) : label}
              >
                <span style={{ fontWeight: fetchVersions ? 500 : 600 }}>
                  {pax ? cleanTagName(label) : label}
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
