// import PageHeader from "@/components/PageHeader";
// import { Button, TextField } from "@mui/material";
"use client";
import SubNav from "@/components/CommonSubNav";
import PageContentWrapper from "@/components/PageWrapper";
import RoleMappingWrapper, { RoleMappingItem } from "@/components/RoleMapping";
import { useState } from "react";

export default function RoleMapping() {
  const [mappings, setMappings] = useState<RoleMappingItem[]>([
    { role: "Admin", permissions: "Admin" },
    { role: "Editor", permissions: "Write" },
    { role: "User", permissions: "Read" },
  ]);

  const handleRoleChange = (
    index: number,
    key: keyof RoleMappingItem,
    value: string,
  ) => {
    const updated = [...mappings];
    updated[index][key] = value;
    setMappings(updated);
  };

  //   const { orderID } = params;
  return (
    <div>
      <PageContentWrapper>
        <RoleMappingWrapper
          roleMappings={mappings}
          onChange={handleRoleChange}
        />
      </PageContentWrapper>
    </div>
  );
}
