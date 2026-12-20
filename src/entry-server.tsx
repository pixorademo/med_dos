import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { metaFor, organizationSchema } from "./seo";
export { alternatePath, languageOf, pageKeys, pathFor } from "./data/navigation";

export const render = (url: string) =>
  renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
