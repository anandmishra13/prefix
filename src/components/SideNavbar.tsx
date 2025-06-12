"use client";

import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListItemButton from "@mui/material/ListItemButton";
import { Toolbar, Typography } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Use stroke-style icons
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";

const drawerWidth = 250;

const navItems = [
  { label: "Product Orders", href: "/", icon: <AssignmentOutlinedIcon /> },
  { label: "CF/CO Mapping", href: "/cfco", icon: <AccountTreeOutlinedIcon /> },
  { label: "History", href: "/history", icon: <HistoryOutlinedIcon /> },
  {
    label: "Role Mapping",
    href: "/role-mapping",
    icon: <ManageAccountsOutlinedIcon />,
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
          gap:"4px",
          ".Mui-selected": {
            backgroundColor: "#E6F3F1 !important",
            borderRadius: "8px",
            "& .MuiTypography-root": {
              fontSize:"14px",
              fontWeight: 600,
            },
            "& .MuiSvgIcon-root": {
              color: "#475466",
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
              padding:"4px",
              borderRadius: "8px",
              color: "#475466",
              fontSize:"14px",
              "&:hover": {
                padding:"4px",
                fontSize:"14px",
                backgroundColor: "#E6F3F1",
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: "36px",
                color: "#475466",
              }}
            >
              {icon}
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography
                  sx={{
                    color: "#475466",
                    fontWeight: pathname === href ? 600 : 500,
                    fontSize: "14px",
                  }}
                >
                  {label}
                </Typography>
              }
            />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
