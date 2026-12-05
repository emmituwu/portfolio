import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // hay otro package-lock.json en una carpeta de más arriba: que use este
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
