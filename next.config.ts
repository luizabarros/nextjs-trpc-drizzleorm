/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname, // força Next a usar a pasta correta
  },
};

module.exports = nextConfig;
