import React from "react";
import TopNavbar from "@/components/TopNavbar";

export default function CommonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TopNavbar />
      <main
        style={{
          paddingTop: "10px",
          paddingLeft: "18px",
          paddingRight: "20px",
          paddingBottom: "8px",
          backgroundColor: "#f9fafb",
          minHeight: "100vh",
          boxSizing: "border-box",
          // background:"#F2F4F8"
        }}
      >
        {children}
      </main>
    </>
  );
}
