import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env:{
    BACKEND:process.env.BACKEND
  }
};

export default nextConfig;
