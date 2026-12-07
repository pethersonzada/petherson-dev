const pagesExport = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Remove the measured render-blocking stylesheet request. Verify both output modes in CI.
  experimental: { inlineCss: true },
  ...(pagesExport ? {
    output: "export",
    images: { unoptimized: true },
    basePath,
    trailingSlash: true,
  } : {
  images: { imageSizes: [16,32,48,64,96,128,160,192,224,256,320,384,480,560] },
  async redirects(){return [{source:"/projetos/face-capture",destination:"/projetos/face-recognition",permanent:true},{source:"/en/projetos/face-capture",destination:"/en/projetos/face-recognition",permanent:true},{source:"/en/projects",destination:"/en/projetos",permanent:true},{source:"/en/projects/:slug",destination:"/en/projetos/:slug",permanent:true}];},
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        {key:"Content-Security-Policy",value:"frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'"},
        {key:"X-Content-Type-Options",value:"nosniff"},
        {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
        {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"},
      ],
    }];
  },
  }),
};
export default nextConfig;
