"use client";

import { Box, Typography, Divider, Checkbox } from "@mui/material";
import CustomDropdown from "../customDropdown";
import SystemFields from "./SystemFields";
import { Props } from "@/interfaces/editProduct";
import { useEffect, useState } from "react";
import { PaxTags } from "@/interfaces/productType";

const EditProductOrder: React.FC<Props> = ({
  orderFields,
  systemFields,
  paxTags,
  onChange,
  onPaxChange,
  mode,
  onValidityChange,
  handleOrderFieldChange,
}) => {
  const [paxTagsValue, setPaxtagsValue] = useState<PaxTags[]>();
  const [checked, setChecked] = useState<boolean>(false);
  const [defaultValue, setDefaultValue] = useState<string>();

  useEffect(() => {
    const fetchPaxTags = async () => {
      try {
        const res = await fetch("/api/pax_tags/list");
        if (!res.ok) throw new Error("Faild to fetch the data");
        const json = await res.json();
        // const mappedValue = json.value.map((tag: PaxTags) => {
        //   const value = tag.name.replace("refs/tags/", "");
        //   return {
        //     ...tag,
        //     value: value,
        //   };
        // });
        setPaxtagsValue(json.value);
        const defaultValue = json.value.filter(
          (pax: { name: string; isLatest: boolean }) => pax.isLatest,
        );
        setDefaultValue(defaultValue.name);
        console.log("defaultValue", defaultValue.name);
      } catch (error) {
        console.error(error);
      }
    };
    fetchPaxTags();
    console.log("paxTags", paxTags);
  }, [paxTags]);

  return (
    <Box sx={{ backgroundColor: "white", borderRadius: 2, padding: 2 }}>
      <Typography gutterBottom fontSize={"1rem"} fontWeight={"600"}>
        Edit Product Order
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <Box display="flex" flexDirection="column" gap={2}>
        {/* Table-like layout */}
        <Box display="flex" flexDirection="column">
          <Box display="flex">
            <Typography
              flexBasis="33.33%"
              variant="subtitle2"
              fontWeight={600}
              fontSize="0.8rem"
              color="text.secondary"
            >
              Field
            </Typography>
            <Typography
              flexBasis="33.33%"
              variant="subtitle2"
              fontWeight={600}
              fontSize="0.8rem"
              color="text.secondary"
            >
              Original Value{" "}
            </Typography>
            <Typography
              flexBasis="33.33%"
              variant="subtitle2"
              fontWeight={600}
              fontSize="0.8rem"
              color="text.secondary"
            >
              {mode === "edit" ? "New Value" : "Submitted Value"}
            </Typography>
          </Box>

          {orderFields.map((field) => (
            <Box
              key={field.key}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
                my: 1,
              }}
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

              <Typography
                flexBasis={mode === "view" ? "33.33%" : "30.33%"}
                variant="subtitle2"
                fontSize="0.8rem"
                fontWeight={500}
                color="text.secondary"
              >
                {field.original || "-"}
              </Typography>
              <Box flexBasis={mode === "view" ? "33.33%" : "36.33%"}>
                {field.options ? (
                  <CustomDropdown
                    width={"100%"}
                    defaultOption={field.value}
                    allOptions={field.options}
                    disabled={field.disabled}
                    editPage={true}
                    onChange={(newValue: string) =>
                      handleOrderFieldChange(field.key!, newValue)
                    }
                  />
                ) : (
                  <Typography
                    variant="subtitle1"
                    fontSize="0.8rem"
                    color="#00886F"
                    fontWeight={500}
                  >
                    {field.value}
                  </Typography>
                )}
              </Box>
            </Box>
          ))}
        </Box>

        <Box display="flex" alignItems="center">
          <Typography variant="subtitle1" fontWeight={600}>
            System Fields
          </Typography>
          {mode == "edit" && (
            <Checkbox
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
            />
          )}
        </Box>

        <Divider sx={{ mb: 2, mt: -2 }} />
        <SystemFields
          systemFields={systemFields}
          paxTags={paxTags}
          onChange={onChange}
          onValidityChange={onValidityChange}
          mode={mode}
          disabled={!checked}
          onPaxChange={onPaxChange}
          paxTagsValue={paxTagsValue!}
          defaultValue={defaultValue}
        />
      </Box>
    </Box>
  );
};

export default EditProductOrder;
