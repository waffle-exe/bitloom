import transfer from "./api/transfer.js";
function register(server) {
  server.middlewares.use("/api/transfer", transfer);
}
export default {
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "method/index.html",
        "benchmarks/index.html",
        "docs/index.html",
        "docs/python/index.html",
        "docs/cli/index.html",
        "docs/studio/index.html",
        "docs/private/index.html",
        "docs/help/index.html",
        "research/index.html",
        "contribute/index.html",
      ],
    },
  },
  plugins: [
    {
      name: "transfer",
      configureServer: register,
      configurePreviewServer: register,
    },
  ],
};
