"use client";

import React, { useEffect, useState } from "react";
import { Box, Typography, TextField, Tooltip } from "@mui/material";
import { FieldItem } from "@/interfaces/editProduct";
import { Option } from "@/interfaces/productType";
import { usePermissions } from "@/app/PermissionsProvider";
import { Permission } from "@/constants/app/permissions";
import CustomDropdown from "../customDropdown";
import { usePathname } from "next/navigation";

interface Props {
  systemFields: FieldItem[];
  paxTags?: string;
  onChange: (key: string, value: string) => void;
  onValidityChange?: (isValid: boolean) => void;
  mode: string;
  onPaxChange: (value: string) => void;
  paxTagsValue: Option[];
  disabled?: boolean;
  tagsDefaultValue?: string;
}

const SystemFields: React.FC<Props> = ({
  systemFields,
  paxTags,
  onPaxChange,
  onChange,
  onValidityChange,
  mode,
  paxTagsValue,
  disabled,
  tagsDefaultValue,
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const { permissionsLoaded, hasPermission } = usePermissions();
  const pathname = usePathname();

  const canEdit =
    permissionsLoaded &&
    !pathname.includes("clone") &&
    hasPermission(
      ...(Permission.HistoryClonePaxVersionInsert.split(":") as [
        string,
        string,
      ]),
    );

  const validateField = (key: string, value: string): string => {
    switch (key) {
      case "productNo":
        if (!value.trim()) return "Product No is required";
        return /^(0[1-9]|[1-9][0-9])$/.test(value)
          ? ""
          : "Must be two digits from 01 to 99";
      case "unitId": {
        if (!value) return "Unit Id is required";
        const num = parseInt(value, 10);
        return !/^[0-9]+$/.test(value) || num < 1 || num > 254
          ? "Must be between 1 and 254"
          : "";
      }
      case "dataServerArea":
        if (!value.trim()) return "Data server area is required";
        return /^L(0[1-9]|[1-9][0-9])$/.test(value)
          ? ""
          : "Must be 'L' followed by 01–99";
      case "alarmServerArea":
        if (!value.trim()) return "Alarm service area is required";
        return /^A(0[1-9]|[1-9][0-9])$/.test(value)
          ? ""
          : "Must be 'A' followed by 01–99";
      case "processArea":
        if (!value.trim()) return "Process area is required";
        return value.trim() === "" ? "Process Area is required" : "";
      case "paxTags":
        if (!value.trim()) return "Major is required";
      default:
        return "";
    }
  };

  useEffect(() => {
    const allValidSystemFields = systemFields.every((field) => {
      const error = validateField(field.key!, field.value!);
      return !error;
    });

    const paxTagsValidate = validateField("paxTags", paxTags?.toString() || "");
    const allValid = allValidSystemFields && !paxTagsValidate;

    if (onValidityChange) {
      onValidityChange(allValid);
    }
  }, [systemFields, onValidityChange, paxTags, paxTagsValue]);

  return (
    <Box className="system-field-flex">
      {systemFields.map((field) => {
        const errorMsg = errors[field.key!] || "";
        const isTouched = touched[field.key!];

        return (
          <Box key={field.key} mb={2}>
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <Typography
                flexBasis="33.33%"
                fontSize="0.8rem"
                fontWeight={500}
                color="#334053"
              >
                {field.label}
                {mode === "edit" && (
                  <span style={{ color: "red", marginLeft: 2 }}>*</span>
                )}
              </Typography>

              <Box flexBasis="66.33%">
                {mode === "view" ? (
                  <Typography fontSize="0.8rem">{field.value}</Typography>
                ) : field.label === "Process Area" ? (
                  <CustomDropdown
                    onChange={(e) => {
                      const value = e;
                      onChange(field.key!, value);
                      const error = validateField(field.key!, value);
                      setErrors((prev) => ({ ...prev, [field.key!]: error }));
                    }}
                    onBlur={() => {
                      setTouched((prev) => ({ ...prev, [field.key!]: true }));
                      const error = validateField(field.key!, field.value!);
                      setErrors((prev) => ({ ...prev, [field.key!]: error }));
                    }}
                    disabled={disabled}
                    allOptions={[
                      { value: "USP", label: "USP" },
                      { value: "DSP", label: "DSP" },
                      { value: "PREP", label: "PREP" },
                    ]}
                    defaultOption={"USP"}
                    width={"100%"}
                    editPage={true}
                    error={isTouched && Boolean(errorMsg)}
                    helperText={isTouched ? errorMsg : undefined}
                  />
                ) : (
                  <Box sx={{ position: "relative", mb: "0.3rem" }}>
                    <TextField
                      fullWidth
                      size="small"
                      disabled={disabled}
                      className="inputCustomStyle"
                      value={field.value}
                      onChange={(e) => {
                        const value = e.target.value;
                        onChange(field.key!, value);
                        const error = validateField(field.key!, value);
                        setErrors((prev) => ({ ...prev, [field.key!]: error }));
                      }}
                      onBlur={() => {
                        setTouched((prev) => ({ ...prev, [field.key!]: true }));
                        const error = validateField(field.key!, field.value!);
                        setErrors((prev) => ({ ...prev, [field.key!]: error }));
                      }}
                      error={isTouched && Boolean(errorMsg)}
                      helperText={isTouched && errorMsg}
                      sx={{
                        "& .MuiFormHelperText-root": {
                          position: "absolute",
                          bottom: "-22px",
                          left: 0,
                          margin: 0,
                          marginTop: "0.2rem",
                        },
                      }}
                    />
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        );
      })}

      <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        <Typography
          flexBasis="33.33%"
          fontSize="0.8rem"
          fontWeight={500}
          color="#334053"
        >
          PaxTags
          {mode === "edit" && (
            <span style={{ color: "red", marginLeft: 2 }}>*</span>
          )}
        </Typography>

        <Box flexBasis="66.33%">
          {mode === "view" ? (
            <Typography fontSize="0.8rem">{paxTags}</Typography>
          ) : (
            (() => {
              const errorMsg = errors["paxTags"] || "";
              const isTouched = touched["paxTags"];
              if (paxTagsValue.length > 0) {
                return (
                  <>
                    <Tooltip
                      title={!canEdit ? "Insufficient permission" : ""}
                      arrow
                      placement="right"
                    >
                      <CustomDropdown
                        onChange={(e) => {
                          const value = e;
                          onPaxChange(value);
                          const error = validateField("paxTags", value);
                          setErrors((prev) => ({ ...prev, paxTags: error }));
                        }}
                        onBlur={() => {
                          setTouched((prev) => ({ ...prev, paxTags: true }));
                          const error = validateField("paxTags", paxTags!);
                          setErrors((prev) => ({ ...prev, paxTags: error }));
                        }}
                        disabled={disabled || !canEdit}
                        allOptions={paxTagsValue ?? []}
                        defaultOption={tagsDefaultValue}
                        width={"100%"}
                        editPage={true}
                        error={isTouched && Boolean(errorMsg)}
                        helperText={isTouched ? errorMsg : undefined}
                      />
                    </Tooltip>
                  </>
                );
              }
            })()
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default SystemFields;
