// components/orderDetails/SystemFields.tsx
"use client";

import React from "react";
import { Box, Typography, TextField, Divider } from "@mui/material";
import CustomDropdown from "../customDropdown";
import { FieldItem } from "@/interfaces/editProduct";

interface Props {
  systemFields: FieldItem[];
  onChange: (key: string, value: string) => void;
  mode: string;
}

const SystemFields: React.FC<Props> = ({ systemFields, onChange, mode }) => {
  return (
    <Box display="flex" flexWrap="wrap" flexDirection={"column"} gap={1}>
      {systemFields.map((field) => (
        <Box key={field.key}>
          <Box
            key={field.key}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
            gap={mode === "edit" ? 2 : 0}
          >
            <Typography
              flexBasis="33.33%"
              variant="subtitle1"
              fontSize="0.8rem"
              color="#334053"
              fontWeight={500}
            >
              {field.label}{" "}
            </Typography>
            <Box flexBasis="66.33%">
              {mode === "view" ? (
                <Typography
                  width={"100%"}
                  variant="subtitle1"
                  fontSize="0.8rem"
                  color="#00886F"
                  fontWeight={500}
                >
                  {field.value}
                </Typography>
              ) : field.options ? (
                <CustomDropdown
                  width={"100%"}
                  defaultOption={field.value}
                  allOptions={field.options}
                />
              ) : (
                <TextField
                  sx={{
                    "& .MuiInputBase-input": {
                      fontSize: "12px",
                      backgroundColor: "#F9FAFB",
                    },
                  }}
                  fullWidth
                  size="small"
                  value={field.value}
                  onChange={(e) => onChange(field.key, e.target.value)}
                />
              )}
            </Box>
          </Box>
          <Divider />
        </Box>
      ))}
    </Box>
  );
};

export default SystemFields;
