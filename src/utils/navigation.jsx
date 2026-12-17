import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { matchRoute, normalizePathname, useDocumentMeta } from './seo.js';

const RouterContext = createContext({
  pathname: '/',
  route: { type: 'home', path: '/' },
  navigate: () => {},
});

function scrollToHashElement(hash) {
  if (!hash || typeof document === 'undefined') return;
  let attempts = 0;
  const tryScroll = () => {
    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (attempts < 10) {
      attempts += 1;
      setTimeout(tryScroll, 50);
    }
  };
  requestAnimationFrame(tryScroll);
}

export function RouterProvider({ initialPath = '/', children }) {
  const [pathname, setPathname] = useState(() => {
    if (typeof window !== 'undefined') {
      return normalizePathname(window.location.pathname);
    }
    return normalizePathname(initialPath);
  });
  const pendingHashRef = useRef(null);

  const route = matchRoute(pathname);

  useDocumentMeta(route);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const initialHash = window.location.hash ? window.location.hash.replace(/^#/, '') : '';
    if (initialHash) {
      scrollToHashElement(initialHash);
    }
  }, []);

  useEffect(() => {
    if (pendingHashRef.current) {
      const hash = pendingHashRef.current;
      pendingHashRef.current = null;
      scrollToHashElement(hash);
    }
  }, [pathname]);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
      const hash = window.location.hash ? window.location.hash.replace(/^#/, '') : '';
      if (hash) {
        pendingHashRef.current = hash;
      }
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
      if (hash) {
        pendingHashRef.current = hash;
      }
      setPathname(targetPath);
    } else if (hash) {
      window.history.replaceState({}, '', `${targetPath}#${hash}`);
      scrollToHashElement(hash);
      return;
    }

    if (!hash) {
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
