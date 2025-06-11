"use client";

import React, { useMemo } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { Breadcrumbs, Link as MUILink, Typography, Box } from "@mui/material";
import Image from "next/image";

const DynamicBreadcrumbs: React.FC = () => {
  const pathname = usePathname();

  const pathSegments = useMemo(
    () => pathname.split("/").filter(Boolean),
    [pathname],
  );

  const breadcrumbs = useMemo(() => {
    return pathSegments.map((segment, index) => {
      const href = "/" + pathSegments.slice(0, index + 1).join("/");
      const label = decodeURIComponent(
        segment.charAt(0).toUpperCase() + segment.slice(1),
      );
      const isLast = index === pathSegments.length - 1;

      return isLast ? (
        <Typography key={href} color="success.main">
          {label}
        </Typography>
      ) : (
        <MUILink
          key={href}
          component={NextLink}
          href={href}
          underline="hover"
          color="text.secondary"
        >
          {label}
        </MUILink>
      );
    });
  }, [pathSegments]);

  return (
    <Breadcrumbs aria-label="breadcrumb" separator=">">
      <MUILink
        component={NextLink}
        href="/"
        underline="hover"
        color="text.secondary"
        aria-label="home"
      >
        <Box display="flex" alignItems="center">
          <Image
            src="/icons/breadcrumb.svg"
            alt="Home"
            width={20}
            height={20}
            style={{ marginRight: 4 }}
          />
        </Box>
      </MUILink>
      {breadcrumbs}
    </Breadcrumbs>
  );
};

export default DynamicBreadcrumbs;
