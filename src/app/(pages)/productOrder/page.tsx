// import PageHeader from "@/components/PageHeader";
// import { Button, TextField } from "@mui/material";

import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Image from "next/image";

export default function ProductOrder() {
  //   const { orderID } = params;

  return (
    <div>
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
            <CustomSearchBar />
          </>
        }
      />
      <div>Product Order List Page</div>
    </div>
  );
}
