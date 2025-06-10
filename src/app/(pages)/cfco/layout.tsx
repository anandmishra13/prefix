import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import AddIcon from "@mui/icons-material/Add";
import { Button } from "@mui/material";

export default function CfcoLayout({
  children,
}: {
  children: React.ReactNode;
  modal?: React.ReactNode; // make modal optional
}) {
  return (
    <>
      <SubNav
        rightSection={
          <>
            <Button variant="contained" startIcon={<AddIcon />}>
              Upload New Version
            </Button>
            <CustomDropdown />
            <CustomSearchBar />
            <CustomDropdown />
          </>
        }
      />
      <main>{children}</main>
    </>
  );
}
