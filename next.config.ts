import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      // When you integrate Square, you will add their image CDN here
      // {
      //   protocol: "https",
      //   hostname: "items-images-production.s3.us-west-2.amazonaws.com", // Example Square domain
      //   port: "",
      //   pathname: "/**",
      // },
    ],
  },
};

export default nextConfig;
