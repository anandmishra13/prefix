// import { cookies } from 'next/headers';
import apiReq from "@/utils/axiosInstance";

// uplode master data file api
export async function DiffMasterDataApi(formData: FormData) {
  try {
    const res = await apiReq.post("/api/lookup_entries/diff", formData);
    const result = await res.data;
    return result;
  } catch (error) {
    return { error: `${error}` };
  }
}

export async function UploadMasterDataApi(formData: FormData) {
  try {
    const res = await apiReq.post("/api/lookup_entries/upload", formData);
    const result = await res.data;
    return result;
  } catch (error) {
    return { error: `${error}` };
  }
}
