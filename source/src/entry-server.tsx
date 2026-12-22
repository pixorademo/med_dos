import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { metaFor, organizationSchema } from "./seo";
export { alternatePath, languageOf, pageKeys, pathFor } from "./data/navigation";

/** `url` is the app path ("/en/about"); `basename` is the folder the site is served from. */
export const render = (url: string, basename = "/") =>
  renderToString(
    <StaticRouter location={basename.replace(/\/$/, "") + url} basename={basename}>
      <App />
    </StaticRouter>,
  );
