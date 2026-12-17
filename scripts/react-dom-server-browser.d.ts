// react-dom ships its web streams renderer as react-dom/server.browser, and
// @types/react-dom only types it under react-dom/server. prerender.mjs uses it.
declare module 'react-dom/server.browser' {
  export { renderToReadableStream } from 'react-dom/server';
}
