/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site: exported to out/ and served as plain files by Azure Static Web Apps
  output: 'export',
  // No image optimization server in a static export (also avoids sharp on Node 18)
  images: { unoptimized: true },
};

export default nextConfig;
