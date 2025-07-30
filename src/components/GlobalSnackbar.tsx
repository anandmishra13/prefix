// components/GlobalSnackbar.tsx
"use client";

import React from "react";
import CustomSnackbar from "./CustomSnackbar";
import { useGlobalSnackbar } from "@/app/hooks/useGlobalSnackbar";

const GlobalSnackbar: React.FC = () => {
  const { open, message, severity, duration, onClose } = useGlobalSnackbar();

  return (
    <CustomSnackbar
      open={open}
      onClose={onClose}
      message={message}
      severity={severity}
      duration={duration}
    />
  );
};

export default GlobalSnackbar;
