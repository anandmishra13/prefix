import type { NextConfig } from "next";
import { version } from "./package.json";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_APP_VERSION: `${version}`,
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/productOrder",
        permanent: true, // or false if it's temporary
      },
    ];
  },
};

export default nextConfig;
