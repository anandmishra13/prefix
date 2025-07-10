import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProductTypeState {
  productTypeId: string;
  productTypeCode: string;
  productTypeName: string;
  isVersionUpdated: boolean;
  VersionId: string;
  triggeredBy: "productType" | "version";
}

const initialState: ProductTypeState = {
  productTypeId: "",
  productTypeCode: "",
  productTypeName: "",
  VersionId: "",
  isVersionUpdated: false,
  triggeredBy: "productType",
};

const productTypeSlice = createSlice({
  name: "productType",
  initialState,
  reducers: {
    setProductTypeId: (state, action: PayloadAction<string>) => {
      state.productTypeId = action.payload;
    },
    setProductTypeCode: (state, action: PayloadAction<string>) => {
      state.productTypeCode = action.payload;
    },
    setProductTypeName: (state, action: PayloadAction<string>) => {
      state.productTypeName = action.payload;
    },
    setProductType: (
      state,
      action: PayloadAction<{ code: string; name: string }>,
    ) => {
      state.productTypeCode = action.payload.code;
      state.productTypeName = action.payload.name;
    },
    setIsVersionUpdated: (state, action: PayloadAction<boolean>) => {
      state.isVersionUpdated = action.payload;
    },
    setVersionId: (state, action: PayloadAction<string>) => {
      state.VersionId = action.payload;
    },
    setTriggeredBy: (
      state,
      action: PayloadAction<"productType" | "version">,
    ) => {
      state.triggeredBy = action.payload;
    },
  },
});

export const {
  setProductTypeId,
  setProductTypeCode,
  setProductTypeName,
  setProductType,
  setIsVersionUpdated,
  setVersionId,
  setTriggeredBy,
} = productTypeSlice.actions;
export default productTypeSlice.reducer;
