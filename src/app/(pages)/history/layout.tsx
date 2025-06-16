import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";

export default function HistoryLayout({
  children,
}: {
  children: React.ReactNode;
  modal?: React.ReactNode; 
}) {
  const bioReactorOption = { value: "bio-reactor", label: "Bio Reactor" };
  return (
    <>
      <SubNav
        rightSection={
          <>
            <CustomDropdown defaultOption={bioReactorOption}/>
            <CustomSearchBar keyword="Order's history" />
          </>
        }
      />
      <main>{children}</main>
    </>
  );
}
