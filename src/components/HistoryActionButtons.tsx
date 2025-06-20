// components/HistoryActionButtons.tsx
"use client";

import { useRouter } from "next/navigation";
import { Box } from "@mui/material";
import Icon from "./IconConfig";

interface Props {
  orderIdVersion: string;
}

const HistoryActionButtons: React.FC<Props> = ({ orderIdVersion }) => {
  const router = useRouter();

  const handleView = () => {
    console.log("first");
    router.push(`/history/details`);
  };

  const handleClone = () => {
    alert("Clone " + orderIdVersion);
  };

  return (
    <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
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
