import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { PAGES, seoHead } from "./seo";

export const routes = [...Object.keys(PAGES), "/404"];
export function renderPage(path) {
  const body=renderToString(<StaticRouter location={path}><App/></StaticRouter>);
  return { body, head:seoHead(path) };
}
