import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";

export default function HistoryLayout({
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
            <CustomDropdown />
            <CustomSearchBar />
          </>
        }
      />
      <main>{children}</main>
    </>
  );
}
