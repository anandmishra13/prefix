"use client";

import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListItemButton from "@mui/material/ListItemButton";
import { Toolbar, Typography, Tooltip } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Icon from "./IconConfig";

const drawerWidth = 250;

const navItems = [
  {
    label: "Product Orders",
    href: "/productOrder",
    icon: <Icon name="note" size={20} />,
  },
  {
    label: "CF/CO Mapping",
    href: "/cfco",
    icon: <Icon name="workflowSquare" size={20} />,
  },
  {
    label: "History",
    href: "/history",
    icon: <Icon name="history" size={20} />,
  },
  {
    label: "Role Mapping",
    href: "/role-mapping",
    icon: <Icon name="userSettings" size={20} />,
    disabled: false,
  },
  {
    label: "Help",
    href: "/docs/coming_soon.pdf",
    icon: <Icon name="userSettings" size={20} />,
    disabled: false,
  },
];

export default function SideNavbar() {
  const pathname = usePathname();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          padding: "24px 8px",
          backgroundColor: "#fff",
        },
      }}
    >
      <Toolbar />
      <List
        disablePadding
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          ".Mui-selected": {
            backgroundColor: "#E6F3F1 !important",
            borderRadius: "8px",
            "& .MuiTypography-root": {
              fontSize: "14px",
              fontWeight: 600,
            },
            "& .MuiSvgIcon-root": {
              color: "#475466",
            },
          },
        }}
      >
        {navItems.map(({ label, href, icon, disabled }) => {
          const listItem = (
            <ListItemButton
              key={label}
              component={!disabled ? Link : "div"} // Prevent navigation
              href={!disabled ? href : undefined}
              selected={pathname.startsWith(href)}
              disabled={disabled}
              sx={{
                padding: "4px",
                borderRadius: "8px",
                color: disabled ? "#B0B0B0" : "#475466", // Slightly dimmed
                fontSize: "14px",
                fontWeight: "600",
                cursor: disabled ? "not-allowed" : "pointer",
                pointerEvents: disabled ? "none" : "auto", // Prevent interaction
                opacity: disabled ? 0.9 : 1, // Still visible but muted
                "&:hover": {
                  backgroundColor: disabled ? "transparent" : "#E6F3F1",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: "36px",
                  color: disabled ? "#B0B0B0" : "#475466",
                }}
              >
                {icon}
              </ListItemIcon>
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
            </ListItemButton>
          );

          return disabled ? (
            <Tooltip title="Coming soon" key={label}>
              <span>{listItem}</span>
            </Tooltip>
          ) : (
            listItem
          );
        })}
      </List>
    </Drawer>
  );
}
