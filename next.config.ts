import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old routes from the previous site structure
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/cv", destination: "/Naresh_Rajesh_Resume.pdf", permanent: false },
      { source: "/resume", destination: "/Naresh_Rajesh_Resume.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
