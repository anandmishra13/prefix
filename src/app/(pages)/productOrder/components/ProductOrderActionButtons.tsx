// src/app/(pages)/productOrder/components/ProductOrderActionButtons.tsx
"use client";

import { Box, Tooltip } from "@mui/material";
import Icon from "../../../../components/IconConfig";
import { ProductOrderData } from "../interface";
import { usePermissions } from "@/app/PermissionsProvider";
import { Permission } from "@/constants/app/permissions";

interface Props {
  order: ProductOrderData;
  onEdit: (order: ProductOrderData) => void;
}

const ProductOrderActionButtons: React.FC<Props> = ({ order, onEdit }) => {
  const { permissionsLoaded, hasPermission } = usePermissions();

  const canEdit =
    permissionsLoaded &&
    hasPermission(
      ...(Permission.ProductOrderCreate.split(":") as [string, string]),
    );

  const handleEditClick = () => {
    if (!canEdit) return;
    onEdit(order);
  };

  return (
    <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
      <Tooltip
        title={!canEdit ? "Insufficient permission" : "Edit"}
        arrow
        placement="right"
      >
        <span>
          <Icon
            name="edit"
            size={16}
            style={{
              cursor: canEdit ? "pointer" : "not-allowed",
              opacity: canEdit ? 1 : 0.5,
            }}
            onClick={handleEditClick}
          />
        </span>
      </Tooltip>
    </Box>
  );
};

export default ProductOrderActionButtons;
