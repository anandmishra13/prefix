// hooks/useGlobalSnackbar.ts
import { useState, useEffect } from "react";
import { snackbarManager } from "@/utils/common/snackbarUtils";

export const useGlobalSnackbar = () => {
  const [state, setState] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "info" | "warning",
    duration: 4000,
  });

  useEffect(() => {
    const unsubscribe = snackbarManager.subscribe(setState);
    return unsubscribe; // Now returns void correctly
  }, []);

  const handleClose = () => {
    snackbarManager.hideSnackbar();
  };

  return { ...state, onClose: handleClose };
};
