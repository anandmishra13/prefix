import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Tooltip,
  Typography,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
} from "@mui/material";
import styles from "@/components/navbars/navbars.module.scss";
import { NavItemProps } from "@/components/navbars/interfaces";

interface CollapsibleNavItemProps extends NavItemProps {
  collapsed?: boolean;
}

const NavItem = ({ label, href, icon, disabled, collapsed }: CollapsibleNavItemProps) => {
  const pathname = usePathname();
  const selected = pathname.startsWith(href);

  const item = (
    <ListItemButton
      component={href.startsWith("https") ? "a" : !disabled ? Link : "div"}
      href={!disabled ? href : undefined}
      target={href.startsWith("https") ? "_blank" : undefined}
      rel={href.startsWith("https") ? "noopener noreferrer" : undefined}
      selected={selected}
      disabled={disabled}
      className={`${styles.navItem} ${disabled ? styles.disabled : ""}`}
      sx={{ justifyContent: collapsed ? 'center' : 'flex-start', px: collapsed ? 1 : 2 }}
    >
      <ListItemIcon
        sx={{
          minWidth: 0,
          mr: collapsed ? 0 : 1.5,
          justifyContent: 'center',
          color: disabled ? "#B0B0B0" : "#475466",
        }}
      >
        {icon}
      </ListItemIcon>
      {!collapsed && (
        <ListItemText
          primary={
            <Typography
              sx={{
                color: disabled ? "#B0B0B0" : "#475466",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              {label}
            </Typography>
          }
        />
      )}
    </ListItemButton>
  );

  return disabled ? (
    <Tooltip title="Coming soon" placement="right">
      <span>{item}</span>
    </Tooltip>
  ) : (
    item
  );
};

export default NavItem;