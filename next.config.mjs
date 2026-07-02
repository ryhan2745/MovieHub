/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  rewrites: async () => [
    {
      source: "/api/:path",
      destination: "http://localhost:3000/api/:path"
    }
  ]
};

export default nextConfig;
