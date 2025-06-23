"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

type ProductTypeContextType = {
  productTypeCode: string;
  setProductTypeCode: (code: string) => void;
};

const ProductTypeContext = createContext<ProductTypeContextType | undefined>(
  undefined,
);

export const useProductType = () => {
  const context = useContext(ProductTypeContext);
  if (!context) {
    throw new Error("useProductType must be used within a ProductTypeProvider");
  }
  return context;
};

export const ProductTypeProvider = ({ children }: { children: ReactNode }) => {
  const [productTypeCode, setProductTypeCode] = useState<string>("");

  return (
    <ProductTypeContext.Provider
      value={{ productTypeCode, setProductTypeCode }}
    >
      {children}
    </ProductTypeContext.Provider>
  );
};
