/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three'], // Важно для 3D библиотек
};

export default nextConfig;