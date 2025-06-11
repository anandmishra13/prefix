import SubNav from "@/components/CommonSubNav";
import CustomDropdown from "@/components/customDropdown";
import CustomSearchBar from "@/components/CustomSearchBar";
import Image from "next/image";

export default function ProductOrderLayout({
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
      <main>{children}</main>
    </>
  );
}
