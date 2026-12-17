export default {
  reactStrictMode: false,
  devIndicators: false,

  // The build used to be forced onto a single CPU (experimental.cpus: 1, no build worker,
  // no parallel compiles). With the screens now much smaller this is no longer needed.
  // If the server runs out of memory during `npm run build`, add back:
  //   experimental: { cpus: 2 },

  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",

  async rewrites() {
    const apiOrigin = (
      process.env.GRID_API_ORIGIN ||
      (process.env.NODE_ENV === "production"
        ? "https://gridv2api.clearenergy.ai"
        : "http://127.0.0.1:4000")
    ).replace(/\/$/, "");

    return [
      {
        source: "/api/v1/:path*",
        destination: `${apiOrigin}/api/v1/:path*`,
      },
    ];
  },
};
