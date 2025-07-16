"use client";

import React from "react";
import { Box, Tooltip } from "@mui/material";
import Icon from "@/components/IconConfig";
import styles from "@/app/(pages)/history/history.module.scss";

import { usePermissions } from "@/app/PermissionsProvider";
import { Permission } from "@/constants/app/permissions";
import { HistoryData } from "../types/interface";

interface Props {
  order: HistoryData;
  onEdit: (order: HistoryData, type: "clone" | "view") => void;
}

const HistoryActionButtons: React.FC<Props> = ({ order, onEdit }) => {
  const { permissionsLoaded, hasPermission } = usePermissions();

  // Only gate Clone by permission
  const [cloneModule, cloneAction] = Permission.HistoryCloneInsert.split(
    ":",
  ) as [string, string];
  const canClone = permissionsLoaded && hasPermission(cloneModule, cloneAction);

  return (
    <Box className={styles.historyButtons}>
      {/* Clone Button (permission-gated) */}
      <Tooltip
        title={canClone ? "Clone" : "Insufficient permission"}
        arrow
        placement="left"
      >
        <span>
          <Icon
            name="clone"
            size={16}
            style={{
              cursor: canClone ? "pointer" : "not-allowed",
              opacity: canClone ? 1 : 0.5,
            }}
            onClick={() => {
              if (canClone) onEdit(order, "clone");
            }}
          />
        </span>
      </Tooltip>

      {/* View Button (always enabled) */}
      <Tooltip title="View" arrow placement="right">
        <span>
          <Icon
            name="view"
            size={16}
            style={{
              cursor: "pointer",
              opacity: 1,
            }}
            onClick={() => onEdit(order, "view")}
          />
        </span>
      </Tooltip>
    </Box>
  );
};

export default HistoryActionButtons;
