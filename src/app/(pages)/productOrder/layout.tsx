"use client";

import React from "react";
import CommonLayout from "@/components/CommonLayout";

export default function ProductOrderLayout({
  children,
}: {
  children: React.ReactNode;
  modal?: React.ReactNode;
}) {
  return (
    <CommonLayout>
      <div>{children}</div>
    </CommonLayout>
  );
}
