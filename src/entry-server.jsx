import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { matchRoute, getPageMetadata } from './utils/seo.js';
import { getAllStaticRoutes } from './data/catalog.js';

export function renderRoute(pathname) {
  const route = matchRoute(pathname);
  const metadata = getPageMetadata(route);
  const appHtml = renderToString(<App initialPath={route.path} />);
  return { appHtml, metadata, route };
}

export { getAllStaticRoutes };
