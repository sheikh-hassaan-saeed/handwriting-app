// Content Security Policy. Kept compatible with Google AdSense (which loads
// scripts, frames and images from many Google-owned hosts) and Google Fonts.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https:",
  "style-src 'self' 'unsafe-inline' https:",
  "font-src 'self' https: data:",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https:",
  "frame-src https:",
  "worker-src 'self' blob:",
  "media-src 'self' blob: data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: false,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: CSP },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/blog/how-to-improve-handwriting",
        destination: "/blog/how-to-improve-handwriting-as-an-adult",
        permanent: true,
      },
      {
        source: "/blog/cursive-vs-print",
        destination: "/blog/cursive-handwriting-practice-sheets",
        permanent: true,
      },
      {
        source: "/blog/how-to-improve-your-handwriting-as-an-adult",
        destination: "/blog/how-to-improve-handwriting-as-an-adult",
        permanent: true,
      },
      {
        source: "/tools/handwriting-worksheet-maker",
        destination: "/tools/handwriting-worksheet-creator",
        permanent: true,
      },
      {
        source: "/tools/cursive-worksheet-generator",
        destination: "/tools/cursive-practice-sheets",
        permanent: true,
      },
      {
        source: "/tools/custom-handwriting-worksheets",
        destination: "/tools/printable-handwriting-worksheets",
        permanent: true,
      },
      {
        source: "/tools/alphabet-tracing-worksheets",
        destination: "/tools/alphabet-tracing-generator",
        permanent: true,
      },
      {
        source: "/tools/sentence-tracing-worksheets",
        destination: "/tools/sentence-tracing-generator",
        permanent: true,
      },
      {
        source: "/tools/name-tracing-worksheets",
        destination: "/tools/name-tracing-generator",
        permanent: true,
      },
      {
        source: "/blog/professional-signature-ideas",
        destination: "/signature-generator",
        permanent: true,
      },
      {
        source: "/blog/modern-calligraphy",
        destination: "/calligraphy",
        permanent: true,
      },
      {
        source: "/teacher-resources",
        destination: "/resources",
        permanent: true,
      },
      {
        source: "/student-resources",
        destination: "/resources",
        permanent: true,
      },
      {
        source: "/study-resources",
        destination: "/resources",
        permanent: true,
      },
      {
        source: "/cornell-notes/template",
        destination: "/cornell-notes",
        permanent: true,
      },
      {
        // Name pages retired before the AdSense application (Jan 2027); kept in git history
        source: "/letter-tracing/name/:slug*",
        destination: "/tools/name-tracing-generator",
        permanent: true,
      },
      {
        source: "/letter-tracing/name",
        destination: "/tools/name-tracing-generator",
        permanent: true,
      },
      {
        source: "/letter-tracing/custom-name",
        destination: "/tools/name-tracing-generator",
        permanent: true,
      },
      {
        source: "/tools/blank-handwriting-paper",
        destination: "/tools/handwriting-paper-generator",
        permanent: true,
      },
      {
        source: "/tools/handwriting-practice-generator",
        destination: "/tools/handwriting-practice-sheets",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
