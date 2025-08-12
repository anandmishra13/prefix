import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProductTypeState {
  productTypeId: string;
  productTypeCode: string;
  productTypeName: string;
  isVersionUpdated: boolean;
  VersionId: string;
  triggeredBy: "productType" | "version";
  productTypeData: Option[]; // Use the correct type here (e.g., ProductType[])
  versionData: Option[];
  originName: string;
}

const initialState: ProductTypeState = {
  productTypeId: "",
  productTypeCode: "",
  productTypeName: "",
  VersionId: "",
  isVersionUpdated: false,
  triggeredBy: "productType",
  productTypeData: [],
  versionData: [],
  originName: "",
};

interface Option {
  value: string;
  label: string;
  productTypeCode?: string;
  subValue?: string;
}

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
    setProductTypeData: (state, action: PayloadAction<Option[]>) => {
      state.productTypeData = action.payload;
    },
    setVersionData: (state, action: PayloadAction<Option[]>) => {
      state.versionData = action.payload;
    },
    setOriginName: (state, action: PayloadAction<string>) => {
      state.originName = action.payload;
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
  setProductTypeData,
  setVersionData,
  setOriginName,
} = productTypeSlice.actions;
export default productTypeSlice.reducer;
