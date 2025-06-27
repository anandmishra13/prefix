// components/HistoryActionButtons.tsx
"use client";

import { useRouter } from "next/navigation";
import { Box } from "@mui/material";
import Icon from "@/components/IconConfig";
import styles from "@/app/(pages)/history/history.module.scss";
import { ActionProps } from "../interface";

const HistoryActionButtons: React.FC<ActionProps> = ({ orderIdVersion }) => {
  const router = useRouter();

  const handleView = () => {
    const orderId = orderIdVersion.split(" ");
    router.push(`/history/${orderId[0]}`);
  };

  const handleClone = () => {
    router.push(`/history/clone`);
  };

  return (
    <Box className={styles.historyButtons}>
      <Icon
        name="clone"
        size={16}
        style={{ cursor: "pointer" }}
        onClick={handleClone}
      />
      <Icon
        name="view"
        size={16}
        style={{ cursor: "pointer" }}
        onClick={handleView}
      />
    </Box>
  );
};

export default HistoryActionButtons;
