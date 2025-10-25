// // next.config.ts
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   images: {
//     remotePatterns: [
//       { protocol: "https", hostname: "res.cloudinary.com", pathname: "/**" },
//       { protocol: "https", hostname: "picsum.photos", pathname: "/**" },
//       { protocol: "https", hostname: "drive.google.com", pathname: "/**" },
//       { protocol: "https", hostname: "lh3.googleusercontent.com", pathname: "/**" },
//     ],
//     formats: ["image/avif", "image/webp"], // smaller, faster
//   },
// };

// export default nextConfig;


// next.config.mjs
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     remotePatterns: [
//       { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
//       { protocol: 'https', hostname: 'lh4.googleusercontent.com' },
//       { protocol: 'https', hostname: 'lh5.googleusercontent.com' },
//       { protocol: 'https', hostname: 'lh6.googleusercontent.com' },
//       { protocol: 'https', hostname: 'drive.google.com' },
//       { protocol: 'https', hostname: '*.googleusercontent.com' },
//     ],
//   },
// };

// export default nextConfig;


// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     // allow the placeholder host you're using on the homepage
//     remotePatterns: [
//       { protocol: "https", hostname: "picsum.photos" },
//       // optional: common Google hosts if you ever render them via <Image>
//       { protocol: "https", hostname: "lh3.googleusercontent.com" },
//       { protocol: "https", hostname: "drive.google.com" },
//     ],
//   },
// };

// module.exports = nextConfig;


/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    // simplest: allow these hosts
    domains: [
      'res.cloudinary.com',   // your Cloudinary assets
      'picsum.photos',        // (you used this in dev/mocks)
      'lh3.googleusercontent.com' // if you ever show Google-hosted thumbs
    ],
    // or use remotePatterns if you prefer stricter matching:
    // remotePatterns: [
    //   { protocol: 'https', hostname: 'res.cloudinary.com' },
    //   { protocol: 'https', hostname: 'picsum.photos' },
    //   { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
    // ],
  },
};
