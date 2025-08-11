"use client";

import { Box, Typography, Divider, Checkbox } from "@mui/material";
import CustomDropdown from "../customDropdown";
import SystemFields from "./SystemFields";
import { Props } from "@/interfaces/editProduct";
import { useEffect, useState } from "react";
import { PaxTags, Option } from "@/interfaces/productType";
import { usePathname } from "next/navigation";
import apiReq from "@/utils/axiosInstance";
import { Permission } from "@/constants/app/permissions";
import { usePermissions } from "@/app/PermissionsProvider";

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
  const [paxTagsValue, setPaxtagsValue] = useState<Option[]>([]);
  const [checked, setChecked] = useState<boolean>(false);
  const [tagsDefaultValue, setTagsDefaultValue] = useState<string>();
  const pathname = usePathname();

  const { permissionsLoaded, hasPermission } = usePermissions();

  const canEdit =
    permissionsLoaded &&
    hasPermission(
      ...(Permission.ProductorderEdit.split(":") as [string, string]),
    );
  useEffect(() => {
    const fetchPaxTags = async () => {
      try {
        const res = await apiReq.get("/api/pax_tags/list");

        const json = await res.data;

        const mappedValue: Option[] = json.value.map((tag: PaxTags) => {
          return {
            value: tag.name,
            label: tag.name,
          };
        });
        setPaxtagsValue(mappedValue);

        const defaultValue = json.value.find(
          (obj: { name: string; isLatest: boolean }) => obj.isLatest === true,
        );
        if (pathname.includes("clone")) {
          setTagsDefaultValue(paxTags);
        } else {
          setTagsDefaultValue(defaultValue.name);
        }

        if (paxTags !== undefined) {
          onPaxChange(paxTags);
        } else {
          onPaxChange(defaultValue.name);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchPaxTags();
  }, [mode]);

  return (
    <Box sx={{ backgroundColor: "white", borderRadius: 2, padding: 2 }}>
      <Typography gutterBottom fontSize={"1rem"} fontWeight={"600"}>
        Edit Product Order
      </Typography>

      <Divider sx={{ mb: 2 }} />

      {mode === "edit" ? (
        <Box display="flex" flexDirection="column" gap={2}>
          {["mapped", "unmapped"].map((section) => {
            const sectionFields = orderFields.filter(
              (field) => field.source === section,
            );
            if (sectionFields.length === 0) return null;

            return (
              <Box key={section} display="flex" flexDirection="column">
                {/* Section title */}
                <Typography
                  variant="h6"
                  fontSize="0.9rem"
                  fontWeight={600}
                  mb={1}
                >
                  {section === "mapped" ? "Mapped Fields" : "Unmapped Fields"}
                </Typography>

                {/* Header row   */}
                <Box
                  display="flex"
                  sx={{
                    backgroundColor: "#eef1f3",
                    padding: "5px 4px",
                    flex: "2",
                    borderRadius: 1,
                  }}
                >
                  <Typography
                    sx={{ flex: "1.8" }}
                    variant="subtitle2"
                    fontWeight={600}
                    fontSize="0.8rem"
                    color="text.secondary"
                  >
                    Field
                  </Typography>
                  <Typography
                    sx={{ flex: "1" }}
                    variant="subtitle2"
                    fontWeight={600}
                    fontSize="0.8rem"
                    color="text.secondary"
                  >
                    Original Value
                  </Typography>
                  <Typography
                    sx={{ flex: "1" }}
                    variant="subtitle2"
                    fontWeight={600}
                    fontSize="0.8rem"
                    color="text.secondary"
                  >
                    New Value
                  </Typography>
                </Box>

                {/* Field rows */}
                {sectionFields.map((field) => (
                  <Box
                    key={field.key}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      my: 1,
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      fontSize="0.8rem"
                      color="#334053"
                      fontWeight={500}
                      sx={{ flex: "2" }}
                    >
                      {field.label}
                    </Typography>

                    <Typography
                      variant="subtitle2"
                      fontSize="0.8rem"
                      fontWeight={500}
                      sx={{ flex: "1" }}
                      color="text.secondary"
                    >
                      {field.original || "-"}
                    </Typography>

                    <Box
                      sx={{
                        flex: "1",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {field.options ? (
                        <CustomDropdown
                          width={"20vw"}
                          defaultOption={field.value}
                          allOptions={field.options}
                          disabled={
                            !canEdit ? true : field.disabled ? true : false
                          }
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
            );
          })}
        </Box>
      ) : (
        <Box display="flex" flexDirection="column">
          <Box
            display="flex"
            sx={{
              backgroundColor: "#eef1f3",
              padding: "5px 4px",
              flex: "2",
              gap: 2,
              borderRadius: 1,
            }}
          >
            <Typography
              sx={{ flex: "2" }}
              variant="subtitle2"
              fontWeight={600}
              fontSize="0.8rem"
              color="text.secondary"
            >
              Field
            </Typography>
            <Typography
              sx={{ flex: "1" }}
              variant="subtitle2"
              fontWeight={600}
              fontSize="0.8rem"
              color="text.secondary"
            >
              Original Value{" "}
            </Typography>
            <Typography
              sx={{ flex: "1" }}
              variant="subtitle2"
              fontWeight={600}
              fontSize="0.8rem"
              color="text.secondary"
            >
              Submitted Value
            </Typography>
          </Box>

          {orderFields.map((field) => (
            <Box
              key={field.key}
              sx={{
                display: "flex",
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
                sx={{ flex: "2" }}
              >
                {field.label}{" "}
              </Typography>

              <Typography
                flexBasis="30.33%" //33.33%
                variant="subtitle2"
                fontSize="0.8rem"
                fontWeight={500}
                sx={{ flex: "1" }}
                color="text.secondary"
              >
                {field.original || "-"}
              </Typography>
              <Box sx={{ flex: "1" }}>
                {field.options ? (
                  <CustomDropdown
                    width={"100%"}
                    defaultOption={field.value}
                    allOptions={field.options}
                    disabled={true}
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
      )}
      {/* System Fields Section */}
      <Box display="flex" alignItems="center" sx={{ mt: 1 }}>
        <Typography variant="subtitle1" fontWeight={600}>
          System Fields
        </Typography>
        {mode == "edit" && (
          <Checkbox
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            disabled={!canEdit}
          />
        )}
      </Box>

      <Divider sx={{ mb: 2, mt: mode === "view" ? "10px" : "" }} />
      <Box
        display="flex"
        sx={{
          backgroundColor: "#eef1f3",
          padding: "5px 4px",
          flex: "2",
          gap: 2,
          mb: 2,
          borderRadius: 1,
        }}
      >
        <Typography
          sx={{ flex: "2" }}
          variant="subtitle2"
          fontWeight={600}
          fontSize="0.8rem"
          color="text.secondary"
        >
          Field
        </Typography>
        {mode === "view" && (
          <Typography
            sx={{ flex: "1" }}
            variant="subtitle2"
            fontWeight={600}
            fontSize="0.8rem"
            color="text.secondary"
          >
            Original Value{" "}
          </Typography>
        )}
        <Typography
          sx={{ flex: "1" }}
          variant="subtitle2"
          fontWeight={600}
          fontSize="0.8rem"
          color="text.secondary"
        >
          Submitted Value
        </Typography>
      </Box>
      <SystemFields
        systemFields={systemFields}
        onChange={onChange}
        onValidityChange={onValidityChange}
        mode={mode}
        disabled={!checked}
        paxTags={paxTags}
        onPaxChange={onPaxChange}
        paxTagsValue={paxTagsValue!}
        tagsDefaultValue={tagsDefaultValue}
      />
    </Box>
  );
};

export default EditProductOrder;
