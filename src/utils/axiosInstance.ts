import axios from "axios";
import { showError } from "@/utils/common/snackbarUtils";

const axiosInstance = axios.create({
  baseURL: "",
  withCredentials: true,
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const resData = error.response?.data;

    if (status === 401) {
      console.warn("Unauthorized. Reloading...");
      showError(`${resData.message || "Something went wrong"}`);
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    }

    const errorMessage = resData?.message || "Something went wrong!";
    // showError(errorMessage)
    console.error("API Error:", errorMessage);
    return Promise.reject(new Error(errorMessage));
  },
);

export default axiosInstance;
