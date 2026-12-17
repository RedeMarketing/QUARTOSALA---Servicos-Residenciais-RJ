import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { matchRoute, normalizePathname, useDocumentMeta } from './seo.js';

const RouterContext = createContext({
  pathname: '/',
  route: { type: 'home', path: '/' },
  navigate: () => {},
});

export function RouterProvider({ initialPath = '/', children }) {
  const [pathname, setPathname] = useState(() => {
    if (typeof window !== 'undefined') {
      return normalizePathname(window.location.pathname);
    }
    return normalizePathname(initialPath);
  });

  const route = matchRoute(pathname);

  useDocumentMeta(route);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to) => {
    if (typeof window === 'undefined') return;

    const [rawPath, hash] = to.split('#');
    const targetPath = normalizePathname(rawPath || '/');
    const currentPath = normalizePathname(window.location.pathname);

    if (targetPath !== currentPath) {
      const fullUrl = hash ? `${targetPath}#${hash}` : targetPath;
      window.history.pushState({}, '', fullUrl);
      setPathname(targetPath);
    } else if (hash) {
      window.history.replaceState({}, '', `${targetPath}#${hash}`);
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function formatHref(to) {
  if (!to || to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('tel:')) {
    return to;
  }
  const [rawPath, hash] = to.split('#');
  const norm = normalizePathname(rawPath || '/');
  return hash ? `${norm}#${hash}` : norm;
}

export function Link({ to, children, className = '', title, onClick, ...rest }) {
  const { navigate } = useRouter();
  const href = formatHref(to);

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    if (to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('tel:')) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={href} onClick={handleClick} className={className} title={title} {...rest}>
      {children}
    </a>
  );
}
