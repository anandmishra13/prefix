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

export default function TopNavbar() {
  return (
    <div>
      <AppBar position="fixed" className={styles.topNavAppbar} elevation={0}>
        <Toolbar>
          <Box className={styles.topNavFlexBetween}>
            <Box sx={{ display: "flex", alignItems: "center" }}>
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
    </div>
  );
}
