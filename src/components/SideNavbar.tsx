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

const drawerWidth = 240;

const navItems = [
  { label: "Home", href: "/", icon: <HomeIcon /> },
  { label: "Dashboard", href: "/dashboard", icon: <DashboardIcon /> },
];

export default function SideNavbar() {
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
      <List>
        {navItems.map(({ label, href, icon }) => (
          <ListItemButton
            key={label}
            component={Link}
            href={href}
            sx={{
              textDecoration: "none",
              color: "inherit",
              "&.Mui-selected": {
                backgroundColor: "#f0f0f0", // Optional: style for active item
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
