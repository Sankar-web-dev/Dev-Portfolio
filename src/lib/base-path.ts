// Must stay in sync with `basePath` in next.config.ts.
// Use for URLs constructed outside next/image and next/link
// (raw <a href>, Audio(), redirect targets, etc.).
export const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/Dev-Portfolio" : "";
