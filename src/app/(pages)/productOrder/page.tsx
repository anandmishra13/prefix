// import PageHeader from "@/components/PageHeader";
// import { Button, TextField } from "@mui/material";

import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Image from "next/image";

import { Box } from "@mui/material";

export default function ProductOrder() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        padding: "20px",
        gap: "16px",
      }}
    >
      <SubNav
        rightSection={
          <>
            <Image
              src="/icons/refresh.svg"
              alt="Home"
              width={20}
              height={20}
              style={{ marginRight: 4 }}
            />
            <CustomDropdown />
            <CustomSearchBar keyword="Order ID" />
          </>
        }
      />
      <div>Product Order List Page</div>
    </Box>
  );
}
