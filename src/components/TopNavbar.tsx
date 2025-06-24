"use client";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import { deepOrange } from "@mui/material/colors";
import { KeyboardArrowDown } from "@mui/icons-material";
import Icon from "./IconConfig";

export default function TopNavbar() {
  return (
    <div suppressHydrationWarning>
      <AppBar
        position="fixed"
        sx={{
          boxShadow: "none",
          borderBottom: "1px solid #E9ECF1",
          backgroundColor: "white",
          color: "black",
        }}
      >
        <Toolbar>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* Left Section: Logo + Title */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Icon name="logo" height={35} width={120} />
            </Box>

            {/* Right Section: Notification + Avatar */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {/* Notification Icon */}
              {/* <Box
                component="img"
                src="/icons/notification.svg"
                alt="Notifications"
                sx={{ height: 32 }}
              /> */}

              {/* Vertical Divider */}
              {/* <Box
                sx={{
                  height: 32,
                  width: "1px",
                  backgroundColor: "grey",
                }}
              /> */}

              {/* Avatar + Down Arrow */}
              <Avatar
                sx={{
                  bgcolor: deepOrange[500],
                  width: 30,
                  height: 30,
                  fontSize: "0.8rem",
                }}
              >
                N
              </Avatar>
              <KeyboardArrowDown sx={{ fontSize: 20 }} />
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
    </div>
  );
}
