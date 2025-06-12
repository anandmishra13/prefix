"use client";

import React from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { Breadcrumbs, Link as MUILink, Typography, Box } from "@mui/material";
import Image from "next/image";
import { getBreadcrumbLabels, getHrefByIndex } from "@/utils/app/breadcrumbs";
import { breadcrumbMap } from "@/app/lib/breadcrumbs/map";

const DynamicBreadcrumbs: React.FC = () => {
  const pathname = usePathname();
  const breadcrumbLabels = getBreadcrumbLabels(pathname, breadcrumbMap);

  return (
    <Breadcrumbs aria-label="breadcrumb" separator=">">
      {breadcrumbLabels.map((label, index) => {
        const isLast = index === breadcrumbLabels.length - 1;

        if (index === 0) {
          return (
            <MUILink
              key="home"
              component={NextLink}
              href="/"
              underline="hover"
              color="text.secondary"
              aria-label="Home"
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
          );
        }

        const href = getHrefByIndex(index, breadcrumbLabels, breadcrumbMap);

        return isLast ? (
          <Typography key={href} color="success.main" fontWeight={500}>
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
      })}
    </Breadcrumbs>
  );
};

export default DynamicBreadcrumbs;
