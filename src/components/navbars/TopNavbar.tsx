"use client";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
// import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
// import { KeyboardArrowDown } from "@mui/icons-material";
import Icon from "@/components/IconConfig";
import styles from "@/components/navbars/navbars.module.scss";
import UserAvatarDropdown from "./UserAvatarDropdown";
import { Drawer, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useEffect, useState } from "react";
import SideNavbar from "./SideNavbar";
import { usePathname } from "next/navigation";

export default function TopNavbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div>
      <AppBar position="fixed" className={styles.topNavAppbar} elevation={0}>
        <Toolbar
          sx={{
            "@media (max-width: 820px)": {
              padding: 0,
            },
          }}
        >
          <Box className={styles.topNavFlexBetween}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <IconButton
                sx={{
                  "@media (min-width: 820px)": {
                    display: "none",
                  },
                }}
                onClick={toggleDrawer(true)}
              >
                <MenuIcon />
              </IconButton>
              <Icon name="logo" height={35} width={120} />
            </Box>

            <Box className={styles.topNavFlexCenter}>
              <UserAvatarDropdown onLogout={() => console.log("Logged out")} />
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer open={open} onClose={toggleDrawer(false)}>
        <SideNavbar />
      </Drawer>
    </div>
  );
}
