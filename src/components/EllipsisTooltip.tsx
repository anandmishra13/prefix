import React, {
  useRef,
  useState,
  useEffect,
  ReactElement,
  cloneElement,
} from "react";
import { Tooltip } from "@mui/material";

interface EllipsisTooltipProps {
  title: string;
  children: ReactElement;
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

  const childWithRef = cloneElement(
    children as React.ReactElement<
      React.HTMLAttributes<HTMLSpanElement>,
      "span"
    >,
    { ref } as unknown as React.HTMLAttributes<HTMLSpanElement>,
  );

  return (
    <Tooltip title={show ? title : ""} arrow disableHoverListener={!show}>
      {childWithRef}
    </Tooltip>
  );
};

export default EllipsisTooltip;
