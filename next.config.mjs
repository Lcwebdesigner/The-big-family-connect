const base = process.env.BASE_PATH ?? "/The-big-family-connect";
export default {
  output: "export",
  basePath: base,
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: base },
};
