"use client";

import { Box } from "@mui/material";
import Icon from "../../../../components/IconConfig";

interface Props {
  orderId: string;
  onEdit: (id: string) => void;
}

const ProductOrderActionButtons: React.FC<Props> = ({ orderId, onEdit }) => {
  return (
    <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
      <Icon
        name="edit"
        size={16}
        style={{ cursor: "pointer" }}
        onClick={() => onEdit(orderId)}
      />
    </Box>
  );
};

export default ProductOrderActionButtons;
