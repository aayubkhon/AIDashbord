import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Yuqori papkadagi boshqa lockfile sababli Turbopack root'ni noto'g'ri
  // aniqlamasligi uchun aniq ko'rsatamiz.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
