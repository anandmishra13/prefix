// components/orderDetails/SystemFields.tsx
"use client";

import React from "react";
import { Box, Typography, TextField } from "@mui/material";
import CustomDropdown from "../customDropdown";
import { FieldItem, PaxVersion } from "@/interfaces/editProduct";

interface Props {
  systemFields: FieldItem[];
  paxVersion?: PaxVersion;
  onChange: (key: string, value: string) => void;
  mode: string;
}

const SystemFields: React.FC<Props> = ({
  systemFields,
  paxVersion,
  onChange,
  mode,
}) => {
  return (
    <Box className="system-field-flex">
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
                  variant="subtitle1"
                  fontSize="0.8rem"
                  color="#334053"
                  fontWeight={500}
                >
                  {field.value}
                </Typography>
              ) : field.options ? (
                <CustomDropdown
                  width={600}
                  defaultOption={field.value}
                  allOptions={field.options}
                />
              ) : (
                <TextField
                  className="inputCustomStyle"
                  fullWidth
                  size="small"
                  value={field.value}
                  onChange={(e) =>
                    onChange(field.key as string, e.target.value)
                  }
                />
              )}
            </Box>
          </Box>
        </Box>
      ))}
      {mode === "view" && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
          gap={2}
        >
          <Typography
            flexBasis="20.33%"
            variant="subtitle1"
            fontSize="0.8rem"
            color="#334053"
            fontWeight={500}
          >
            PAx Version
          </Typography>
          <Box
            display="flex"
            flexBasis="66.33%"
            flexWrap="wrap"
            alignItems={"center"}
          >
            <Box display={"flex"} flexBasis="43%">
              <Typography
                flexBasis="12.33%"
                variant="subtitle1"
                fontSize="0.8rem"
                color="#334053"
                fontWeight={500}
              >
                Major
              </Typography>
              <Typography
                variant="subtitle1"
                fontSize="0.8rem"
                color="#334053"
                marginLeft={"1rem"}
                fontWeight={500}
              >
                {paxVersion?.major}
              </Typography>
            </Box>
            <Box display={"flex"} flexBasis="43%">
              <Typography
                flexBasis="12.33%"
                variant="subtitle1"
                fontSize="0.8rem"
                color="#334053"
                fontWeight={500}
              >
                Minor
              </Typography>
              <Typography
                variant="subtitle1"
                fontSize="0.8rem"
                color="#334053"
                marginLeft={"1rem"}
                fontWeight={500}
              >
                {paxVersion?.minor}
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default SystemFields;
