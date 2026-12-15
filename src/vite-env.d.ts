/// <reference types="vite/client" />

/** A code file's highlighted HTML, made at build time (vite.config.ts). */
declare module '*?highlight' {
  const html: string;
  export default html;
}
