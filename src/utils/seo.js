import { useEffect } from 'react';
import {
  SITE_URL,
  SERVICES,
  REGIONS,
  getServiceBySlug,
  getRegionBySlug,
  getCityInfo,
} from '../data/catalog.js';

export function normalizePathname(pathname) {
  if (!pathname) return '/';
  const clean = pathname.split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean || '/';
}

export function matchRoute(pathname) {
  const path = normalizePathname(pathname);

  if (path === '/') {
    return { type: 'home', path: '/' };
  }

  if (path === '/servicos') {
    return { type: 'services-index', path: '/servicos' };
  }

  if (path.startsWith('/servicos/')) {
    const slug = path.replace('/servicos/', '');
    const service = getServiceBySlug(slug);
    if (service) {
      return { type: 'service', path, slug, service };
    }
  }

  if (path === '/regioes') {
    return { type: 'regions-index', path: '/regioes' };
  }

  if (path.startsWith('/regioes/')) {
    const slug = path.replace('/regioes/', '');
    const region = getRegionBySlug(slug);
    if (region) {
      return { type: 'region', path, slug, region };
    }
  }

  // Match /:uf/:city/:service
  const parts = path.split('/').filter(Boolean);
  if (parts.length === 3 && parts[0].length === 2) {
    const [uf, citySlug, serviceSlug] = parts;
    const service = getServiceBySlug(serviceSlug);
    if (service) {
      const cityInfo = getCityInfo(uf, citySlug);
      return {
        type: 'local-service',
        path,
        uf: uf.toLowerCase(),
        citySlug,
        serviceSlug,
        cityInfo,
        service,
      };
    }
  }

  return { type: 'home', path: '/' };
}

export function getPageMetadata(route) {
  const canonicalUrl = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;

  if (route.type === 'service') {
    const { service } = route;
    const title = `${service.title} | Orçamento Direto via WhatsApp — QUARTO SALA`;
    const description = `Contrate ${service.title} com profissionais verificados na sua cidade. ${service.shortDesc} Faixa média: ${service.priceRange}. Orçamento grátis sem comissão.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      serviceType: service.title,
      category: service.categoryName,
      description: service.fullDesc,
      url: canonicalUrl,
      provider: {
        '@type': 'Organization',
        name: 'QUARTO SALA Serviços Residenciais',
        url: SITE_URL,
        telephone: '+55-22-99846-3958',
      },
      areaServed: {
        '@type': 'Country',
        name: 'Brasil',
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'BRL',
        description: service.priceRange,
      },
    };
    return { title, description, canonicalUrl, jsonLd };
  }

  if (route.type === 'region') {
    const { region } = route;
    const title = `Serviços Residenciais na Região ${region.name} (${region.states.join(', ')}) | QUARTO SALA`;
    const description = `Encontre profissionais verificados na Região ${region.name} (${region.stateNames.join(', ')}). Limpeza, elétrica, pintura, reformas e cuidadores com contato direto via WhatsApp.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Serviços Residenciais na Região ${region.name}`,
      description,
      url: canonicalUrl,
      about: {
        '@type': 'Place',
        name: `Região ${region.name} do Brasil`,
      },
    };
    return { title, description, canonicalUrl, jsonLd };
  }

  if (route.type === 'local-service') {
    const { cityInfo, service } = route;
    const title = `${service.title} em ${cityInfo.city} (${cityInfo.state}) | Orçamento Direto — QUARTO SALA`;
    const description = `Contrate ${service.title} de confiança em ${cityInfo.city} (${cityInfo.state}). Atendimento rápido para residências e condomínios com orçamento direto via WhatsApp sem comissão.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${service.title} em ${cityInfo.city} (${cityInfo.state})`,
      serviceType: service.title,
      description,
      url: canonicalUrl,
      provider: {
        '@type': 'LocalBusiness',
        name: `QUARTO SALA Serviços - ${cityInfo.city}`,
        telephone: '+55-22-99846-3958',
        address: {
          '@type': 'PostalAddress',
          addressLocality: cityInfo.city,
          addressRegion: cityInfo.state,
          addressCountry: 'BR',
        },
      },
      areaServed: {
        '@type': 'City',
        name: cityInfo.city,
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'BRL',
        description: `Estimativa regional: ${service.priceRange}`,
      },
    };
    return { title, description, canonicalUrl, jsonLd };
  }

  if (route.type === 'services-index') {
    const title = 'Todos os Serviços Residenciais e Condominiais | QUARTO SALA';
    const description = `Confira todas as ${SERVICES.length} especialidades de serviços residenciais e condominiais da Quarto Sala: faxineira, eletricista, encanador, pintor, reformas, cuidadores e jardinagem.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Catálogo Completo de Serviços Residenciais',
      description,
      url: canonicalUrl,
    };
    return { title, description, canonicalUrl, jsonLd };
  }

  if (route.type === 'regions-index') {
    const title = 'Regiões e Cidades Atendidas no Brasil | QUARTO SALA';
    const description = `Explore as ${REGIONS.length} regiões do Brasil atendidas pela Quarto Sala: Sudeste, Sul, Centro-Oeste, Nordeste e Norte. Encontre profissionais na sua cidade.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Regiões Atendidas pela Quarto Sala',
      description,
      url: canonicalUrl,
    };
    return { title, description, canonicalUrl, jsonLd };
  }

  // Default Home
  return {
    title: 'QUARTO SALA Serviços Residenciais | Encontre Profissionais na Sua Cidade',
    description:
      'Contrate profissionais de confiança para serviços residenciais e condominiais. Limpeza, elétrica, pintura, reformas e jardinagem com orçamento direto via WhatsApp sem comissão.',
    canonicalUrl: `${SITE_URL}/`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'QUARTO SALA Serviços Residenciais',
      description:
        'Plataforma de contratação direta de serviços residenciais e condominiais. Limpeza, reformas, elétrica, hidráulica e cuidadores.',
      url: `${SITE_URL}/`,
      telephone: '+55-22-99846-3958',
      email: 'redemarketingblog@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Av. Paulista, 1000',
        addressLocality: 'São Paulo',
        addressRegion: 'SP',
        addressCountry: 'BR',
      },
      priceRange: '$$',
      areaServed: 'BR',
    },
  };
}

export function useDocumentMeta(route) {
  useEffect(() => {
    const meta = getPageMetadata(route);
    document.title = meta.title;

    const setMetaTag = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);
    setMetaTag('meta[property="og:url"]', 'content', meta.canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);
    setMetaTag('link[rel="canonical"]', 'href', meta.canonicalUrl);

    let ldScript = document.querySelector('script[type="application/ld+json"]');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(meta.jsonLd);
    }
  }, [route]);
}
