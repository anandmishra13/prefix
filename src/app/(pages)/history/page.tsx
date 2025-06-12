// import PageHeader from "@/components/PageHeader";
// import { Button, TextField } from "@mui/material";

import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";

export default function HistoryPage() {

  return (
    <div>
      {/* <PageHeader
        title="Dashboard"
        breadcrumbs={[
          { label: 'History' },
        ]}
      >
        <form>
          <TextField size="small" label="Search" sx={{ mr: 2 }} />
          <Button variant="contained">Filter</Button>
        </form>
      </PageHeader> */}

      {/* Page Content */}
      <SubNav
        rightSection={
          <>
            <CustomDropdown />
            <CustomSearchBar keyword="Order's history" />


          </>
        }
      />

      <div>Your dashboard content here</div>
    </div>
  );
}
