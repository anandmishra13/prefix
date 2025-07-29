"use client";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
// import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
// import { KeyboardArrowDown } from "@mui/icons-material";
import Icon from "@/components/IconConfig";
import styles from "@/components/navbars/navbars.module.scss";
import UserAvatarDropdown from "./UserAvatarDropdown";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import { Drawer, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useEffect, useState } from "react";
import SideNavbar from "./SideNavbar";
import { usePathname } from "next/navigation";

export default function TopNavbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleDrawer = () => () => {
    setOpen(!open);
  };
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 820px)");

    const handleWidthChange = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) {
        setOpen(false);
      }
    };

    if (mediaQuery.matches) setOpen(false);

    mediaQuery.addEventListener("change", handleWidthChange);

    return () => mediaQuery.removeEventListener("change", handleWidthChange);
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
                onClick={toggleDrawer()}
              >
                <MenuIcon />
              </IconButton>
              <Icon name="logo" height={35} width={120} />

              <Divider
                orientation="vertical"
                flexItem
                sx={{
                  marginX: 1.5,
                  height: "30px",
                  alignSelf: "center",
                }}
              />

              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  fontSize: "16px",
                  color: "inherit",
                }}
              >
                Prefix
              </Typography>
              <Chip
                label={process.env.NEXT_PUBLIC_APP_VERSION}
                sx={{
                  backgroundColor: "rgb(0, 136, 111)",
                  color: "#FFFFFF",
                  fontSize: "13px",
                  height: "22px",
                  padding: "0 0px",
                  borderRadius: "4px",
                  marginLeft: 1,
                }}
                size="small"
              />
            </Box>

            <Box className={styles.topNavFlexCenter}>
              <UserAvatarDropdown onLogout={() => console.log("Logged out")} />
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer open={open} onClose={toggleDrawer()}>
        <SideNavbar />
      </Drawer>
    </div>
  );
}
