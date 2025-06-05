"use client";

import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListItemButton from "@mui/material/ListItemButton";
import HomeIcon from "@mui/icons-material/Home";
import DashboardIcon from "@mui/icons-material/Dashboard";
import { Toolbar } from "@mui/material";
import Link from "next/link";
import {
  HistoryOutlined,
  SupervisedUserCircleOutlined,
} from "@mui/icons-material";
import { usePathname } from "next/navigation";

const drawerWidth = 240;

const navItems = [
  { label: "Product Orders", href: "/", icon: <HomeIcon /> },
  { label: "CF-CO", href: "/cfco", icon: <DashboardIcon /> },
  { label: "History", href: "/history", icon: <HistoryOutlined /> },
  {
    label: "Role Mapping",
    href: "/role-mapping",
    icon: <SupervisedUserCircleOutlined />,
  },
];

export default function SideNavbar() {
  const pathname = usePathname(); // get current path
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" },
      }}
    >
      <Toolbar />
      <List
        sx={{
          // this ensures selected items inside this List get green background
          ".Mui-selected": {
            backgroundColor: "#E6F3F1 !important",
            "&:hover": {
              backgroundColor: "#E6F3F1 !important",
            },
          },
        }}
      >
        {navItems.map(({ label, href, icon }) => (
          <ListItemButton
            key={label}
            component={Link}
            href={href}
            selected={pathname === href}
            sx={{
              textDecoration: "none",
              color: "inherit",
              "&:hover": {
                backgroundColor: "#E6F3F1 !important",
              },
            }}
          >
            <ListItemIcon>{icon}</ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
