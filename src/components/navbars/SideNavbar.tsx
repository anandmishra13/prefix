"use client";

import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import { Toolbar, Tooltip, IconButton, Box } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import styles from "@/components/navbars/navbars.module.scss";
import NavItem from "@/components/navbars/NavItem";
import Icon from "@/components/IconConfig";

import { usePermissions } from "@/app/PermissionsProvider";
import { Permission } from "@/constants/app/permissions";
import { useEffect, useState } from "react";

interface NavEntry {
  label: string;
  href: string;
  icon: React.ReactNode;
  permission?: Permission;
  disabled?: boolean;
}

const navItems: NavEntry[] = [
  {
    label: "Product Orders",
    href: "/productOrder",
    icon: <Icon name="note" size={20} />,
  },
  {
    label: "CF/CO Mapping",
    href: "/cfco",
    icon: <Icon name="workflowSquare" size={20} />,
    permission: Permission.CfCoRead,
  },
  {
    label: "History",
    href: "/history",
    icon: <Icon name="history" size={20} />,
  },
  {
    label: "Help",
    href: "https://app.arcade.software/share/1vgsn03kTPjXnssHYkZ2",
    icon: <Icon name="auditLogs" size={20} />,
    disabled: false,
  },
];

export default function SideNavbar() {
  const { permissionsLoaded, hasPermission } = usePermissions();
  const [collapsed, setCollapsed] = useState(false);

  const drawerWidth = collapsed ? 64 : 250;

  const toggleCollapse = () => {
    setCollapsed((prev) => !prev);
  };

useEffect(() => {
    document.body.classList.toggle('sidebar-collapsed', collapsed);
    document.body.classList.toggle('sidebar-expanded', !collapsed);
  }, [collapsed]);
  
  return (
    <Drawer
      variant="permanent"
      className={styles.drawer}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box', 
          backgroundColor: '#fff',
         display:'flex',
          transition: 'width 0.3s',
          overflowX: 'hidden',  
        flexDirection: 'column',
      height: '100vh', 
      justifyContent: 'space-between',    
      },
      }}
    >
      <Box sx={{ p: 0, textAlign: 'center' }}>
      <Toolbar
        sx={{
          display: 'flex',
          justifyContent: collapsed ? 'center' : 'flex-end',
        }}
      >
      </Toolbar>

      <List disablePadding className={styles.navList}>
        {navItems.map(({ permission, disabled: explicitDisabled, ...item }) => {
          const isDisabled =
            explicitDisabled ??
            (permission
              ? !permissionsLoaded ||
                !hasPermission(...(permission.split(":") as [string, string]))
              : false);

          const navContent = (
            <span
              style={{
                display: "block",
                cursor: isDisabled ? "not-allowed" : "pointer",
              }}
            >
              <NavItem
                {...item}
                disabled={isDisabled}
                collapsed={collapsed}
              />
            </span>
          );

          return (
            <div key={item.label}>
              {isDisabled ? (
                <Tooltip title="Permission required" placement="right">
                  {navContent}
                </Tooltip>
              ) : (
                navContent
              )}
            </div>
          );
        })}
      </List>
      </Box>
      <Box sx={{ p: 1, textAlign: 'right' }}>
    <IconButton onClick={toggleCollapse} size="small" >
      {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
    </IconButton>
    </Box>
    </Drawer>
  );
}