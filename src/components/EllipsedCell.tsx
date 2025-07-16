import React, { ReactNode, forwardRef } from "react";
import EllipsisTooltip from "./EllipsisTooltip";

interface EllipsedCellProps {
  title: string;
  children?: ReactNode;
  style?: React.CSSProperties;
}

const defaultStyle: React.CSSProperties = {
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  display: "block",
  width: "100%",
};

const EllipsedCell = forwardRef<HTMLSpanElement, EllipsedCellProps>(
  ({ title, children, style }, ref) => (
    <EllipsisTooltip title={title}>
      <span ref={ref} style={{ ...defaultStyle, ...style }}>
        {children != null ? String(children) : ""}
      </span>
    </EllipsisTooltip>
  ),
);

EllipsedCell.displayName = "EllipsedCell";

export default EllipsedCell;
