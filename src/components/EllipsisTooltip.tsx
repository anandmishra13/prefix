import React, { useRef, useState, useEffect, ReactNode } from "react";
import { Tooltip } from "@mui/material";

interface EllipsisTooltipProps {
  title: string;
  children: ReactNode;
}

const EllipsisTooltip: React.FC<EllipsisTooltipProps> = ({
  title,
  children,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const checkOverflow = () => {
      const el = ref.current;
      if (el) {
        const isOverflowing = el.scrollWidth > el.clientWidth;
        if (isOverflowing !== show) setShow(isOverflowing); // avoid re-renders
      }
    };

    checkOverflow();
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, [title, show]);

  return (
    <Tooltip title={show ? title : ""} arrow disableHoverListener={!show}>
      <span ref={ref} className="tooltip-style">
        {children}
      </span>
    </Tooltip>
  );
};

export default EllipsisTooltip;
