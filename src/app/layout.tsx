"use client";

import { ReactNode } from "react";
import TopNavbar from "@/components/navbars/TopNavbar";
import SideNavbar from "@/components/navbars/SideNavbar";
import { Box, Toolbar } from "@mui/material";
import Providers from "./providers";

const drawerWidth = 250;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" style={{ height: "100%" }}>
      <head />
      <body
        style={{
          margin: 0,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden", // prevent body scroll and horizontal scroll
        }}
      >
        <Providers>
          {/* Top Navbar */}
          <Box
            component="header"
            sx={{
              flexShrink: 0, // don't shrink
              background: "#FFFFF",
            }}
          >
            <TopNavbar />
          </Box>

          {/* Main content area: sidebar + main */}
          <Box
            component="main"
            sx={{
              zIndex: 9,
              display: "flex",
              flexGrow: 1,
              height: 0, // important: lets flexGrow control height instead of default min-height
              overflow: "hidden", // prevent horizontal scroll
            }}
          >
            {/* Sidebar */}
            <Box
              sx={{
                width: drawerWidth,
                flexShrink: 0,
                borderRight: "1px solid #ddd", // optional border
                overflowY: "auto", // sidebar can scroll vertically if needed
              }}
            >
              <SideNavbar />
            </Box>

            {/* Page content */}
            <Box
              sx={{
                flexGrow: 1,
                p: 0,
                paddingTop: "1rem",
                height: "100%",
              }}
            >
              {/* Add toolbar spacer if TopNavbar uses MUI Toolbar height */}
              <Toolbar variant="dense" />
              {children}
            </Box>
          </Box>
        </Providers>
      </body>
    </html>
  );
}
