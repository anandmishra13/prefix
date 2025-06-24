"use client";

import React from "react";
import {
  Box,
  Typography,
  TextField,
  Divider,
  MenuItem,
  Select,
  FormControl,
  Button,
} from "@mui/material";

export type RoleMappingItem = {
  role: string;
  permissions: string;
};

interface Props {
  roleMappings: RoleMappingItem[];
  onChange: (index: number, key: keyof RoleMappingItem, value: string) => void;
}

const permissionOptions = ["Read", "Write", "Admin"];

const RoleMappingWrapper: React.FC<Props> = ({ roleMappings, onChange }) => {
  return (
    <Box sx={{ backgroundColor: "white", borderRadius: 2, p: 2, mt: "-1rem" }}>
      <Typography gutterBottom fontSize={"1rem"} fontWeight={600}>
        Role Mapping
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <Box display="flex" flexDirection="column" gap={2} mb={2}>
        {/* Header Row */}
        <Box display="flex" gap={2} px={1}>
          <Typography
            flex={1}
            fontWeight={500}
            fontSize={"1rem"}
            color="text.secondary"
          >
            System Roles
          </Typography>
          <Typography
            flex={1}
            fontWeight={500}
            fontSize={"1rem"}
            color="text.secondary"
          >
            Azure AD Roles
          </Typography>
        </Box>

        {/* Mapping Rows */}
        {roleMappings.map((item, idx) => (
          <Box key={idx} display="flex" gap={2} alignItems="center">
            <TextField
              value={item.role}
              onChange={(e) => onChange(idx, "role", e.target.value)}
              size="small"
              fullWidth
              placeholder="e.g., Reviewer"
              sx={{
                flex: 1,
                "& .MuiInputBase-input": {
                  color: "text.secondary", // actual text color
                },
                "& .MuiInputBase-input::placeholder": {
                  color: "text.secondary", // placeholder color
                  opacity: 1, // ensure it doesn't get faded
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "text.secondary", // optional: change border color
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "text.secondary", // border on hover
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "text.secondary", // border on focus
                },
              }}
            />

            <FormControl size="small" fullWidth sx={{ flex: 1 }}>
              <Select
                value={item.permissions}
                onChange={(e) => onChange(idx, "permissions", e.target.value)}
                displayEmpty
                sx={{
                  color: "text.secondary",
                  "& .MuiSelect-select": {
                    color: "text.secondary",
                  },
                  "& .MuiSvgIcon-root": {
                    color: "text.secondary", // Optional: change icon color too
                  },
                }}
                renderValue={(selected) => {
                  if (!selected) {
                    return (
                      <span style={{ color: "rgba(0, 0, 0, 0.38)" }}>
                        Select permission
                      </span>
                    ); // default MUI placeholder style
                  }
                  return selected;
                }}
              >
                {permissionOptions.map((opt) => (
                  <MenuItem key={opt} value={opt}>
                    {opt}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        ))}
      </Box>
      <Box gap={2} display={"flex"} justifyContent={"flex-end"}>
        <Button
          variant="outlined"
          sx={{
            textTransform: "none",
            color: "#00886F",
            borderColor: "#00886F",
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={() => {}}
          variant="contained"
          sx={{
            textTransform: "none",
            backgroundColor: "#00886F",
            color: "#FFF",
          }}
        >
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default RoleMappingWrapper;
