"use client";

import { Backdrop, Box, keyframes } from "@mui/material";
import Icon from "./IconConfig";

type SpinnerLoaderProps = {
  open: boolean;
};

// Animation: glowing ring
const glow = keyframes`
  0% {
    box-shadow: 0 0 0px rgba(0, 136, 111, 0.4);
  }
  50% {
    box-shadow: 0 0 30px rgba(0, 136, 111, 0.7);
  }
  100% {
    box-shadow: 0 0 0px rgba(0, 136, 111, 0.4);
  }
`;

export default function SpinnerLoader({ open }: SpinnerLoaderProps) {
  return (
    <Backdrop
      open={open}
      sx={{
        backdropFilter: "blur(6px)",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        zIndex: 1300,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
      }}
    >
      <Box
        sx={{
          p: 2,
          borderRadius: "50%",
          animation: `${glow} 2s infinite ease-in-out`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fff",
        }}
      >
        {/* <CircularProgress
          size={70}
          thickness={5}
          sx={{
            color: "#00b894",
          }}
        /> */}
        <Box
          sx={{
            height: "35px",
            width: "35px",
            borderRadius: "50%",
            backgroundColor: "transparent",
            objectFit: "cover",
          }}
        >
          <Icon name="loader" height={35} width={35} />
        </Box>
      </Box>
    </Backdrop>
  );
}
