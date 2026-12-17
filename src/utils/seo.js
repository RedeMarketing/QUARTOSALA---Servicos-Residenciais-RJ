import { useEffect } from 'react';
import {
  SITE_URL,
  SERVICES,
  REGIONS,
  WHATSAPP_SCHEMA_TEL,
  CONTACT_EMAIL,
  getServiceBySlug,
  getRegionBySlug,
  getMunicipalityBySlug,
  getCityInfo,
} from '../data/catalog.js';

export function normalizePathname(pathname) {
  if (!pathname) return '/';
  const clean = pathname.split('?')[0].split('#')[0];
  if (clean === '/' || clean === '') return '/';
  const trimmed = clean.replace(/\/+$/, '');
  return `${trimmed}/`;
}

export function matchRoute(pathname) {
  const path = normalizePathname(pathname);

  if (path === '/') {
    return { type: 'home', path: '/' };
  }

  if (path === '/rj/') {
    return { type: 'cities-index', path: '/rj/' };
  }

  if (path === '/servicos/') {
    return { type: 'services-index', path: '/servicos/' };
  }

  if (path.startsWith('/servicos/')) {
    const slug = path.replace(/^\/servicos\//, '').replace(/\/$/, '');
    const service = getServiceBySlug(slug);
    if (service) {
      return { type: 'service', path: `/servicos/${service.slug}/`, slug: service.slug, service };
    }
  }

  if (path === '/regioes/') {
    return { type: 'regions-index', path: '/regioes/' };
  }

  if (path.startsWith('/regioes/')) {
    const slug = path.replace(/^\/regioes\//, '').replace(/\/$/, '');
    const region = getRegionBySlug(slug);
    if (region) {
      return { type: 'region', path: `/regioes/${region.slug}/`, slug: region.slug, region };
    }
  }

  const parts = path.split('/').filter(Boolean);

  // Match /rj/:citySlug/ (dedicated page for each of the 92 RJ municipalities)
  if (parts.length === 2 && parts[0].toLowerCase() === 'rj') {
    const citySlug = parts[1].toLowerCase();
    const cityInfo = getMunicipalityBySlug(citySlug) || getCityInfo('rj', citySlug);
    return {
      type: 'city',
      path: `/rj/${cityInfo.citySlug}/`,
      citySlug: cityInfo.citySlug,
      cityInfo,
    };
  }

  // Match /rj/:citySlug/:serviceSlug/
  if (parts.length === 3 && parts[0].toLowerCase() === 'rj') {
    const [, citySlug, serviceSlug] = parts;
    const service = getServiceBySlug(serviceSlug);
    if (service) {
      const cityInfo = getCityInfo('rj', citySlug);
      return {
        type: 'local-service',
        path: `/rj/${cityInfo.citySlug}/${service.slug}/`,
        uf: 'rj',
        citySlug: cityInfo.citySlug,
        serviceSlug: service.slug,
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
    const title = `${service.title} no Rio de Janeiro (RJ) | Orçamento Direto — QUARTO SALA`;
    const description = `Contrate ${service.title} no Estado do Rio de Janeiro com profissionais verificados. ${service.shortDesc} Faixa média: ${service.priceRange}. Orçamento grátis pelo WhatsApp.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${service.title} no Rio de Janeiro`,
      serviceType: service.title,
      category: service.categoryName,
      description: service.fullDesc,
      url: canonicalUrl,
      provider: {
        '@type': 'Organization',
        name: 'QUARTO SALA Serviços Residenciais',
        url: SITE_URL,
        telephone: WHATSAPP_SCHEMA_TEL,
      },
      areaServed: {
        '@type': 'State',
        name: 'Rio de Janeiro',
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'BRL',
        description: service.priceRange,
      },
    };
    return { title, description, canonicalUrl, jsonLd };
  }

  if (route.type === 'city') {
    const { cityInfo } = route;
    const title = `Serviços Residenciais em ${cityInfo.city} (RJ) | Orçamento WhatsApp — QUARTO SALA`;
    const description = `Contrate diaristas, eletricistas, encanadores, pintores, reformas, cuidadores e serviços para condomínios em ${cityInfo.city} (${cityInfo.regionName} - RJ) com contato direto pelo WhatsApp.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: `QUARTO SALA Serviços - ${cityInfo.city} (RJ)`,
      description,
      url: canonicalUrl,
      telephone: WHATSAPP_SCHEMA_TEL,
      email: CONTACT_EMAIL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: cityInfo.city,
        addressRegion: 'RJ',
        addressCountry: 'BR',
      },
      areaServed: {
        '@type': 'City',
        name: cityInfo.city,
      },
      priceRange: '$$',
    };
    return { title, description, canonicalUrl, jsonLd };
  }

  if (route.type === 'region') {
    const { region } = route;
    const title = `Serviços Residenciais na ${region.name} (RJ) | QUARTO SALA`;
    const description = `Encontre profissionais verificados na ${region.name}, Estado do Rio de Janeiro. Limpeza, elétrica, pintura, reformas e cuidadores com contato direto via WhatsApp.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Serviços Residenciais na ${region.name} (RJ)`,
      description,
      url: canonicalUrl,
      about: {
        '@type': 'Place',
        name: `${region.name}, Rio de Janeiro`,
      },
    };
    return { title, description, canonicalUrl, jsonLd };
  }

  if (route.type === 'local-service') {
    const { cityInfo, service } = route;
    const title = `${service.title} em ${cityInfo.city} (RJ) | Orçamento Direto — QUARTO SALA`;
    const description = `Contrate ${service.title} de confiança em ${cityInfo.city} (RJ). Atendimento rápido para residências e condomínios com orçamento direto via WhatsApp sem comissão.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${service.title} em ${cityInfo.city} (RJ)`,
      serviceType: service.title,
      description,
      url: canonicalUrl,
      provider: {
        '@type': 'LocalBusiness',
        name: `QUARTO SALA Serviços - ${cityInfo.city}`,
        telephone: WHATSAPP_SCHEMA_TEL,
        address: {
          '@type': 'PostalAddress',
          addressLocality: cityInfo.city,
          addressRegion: 'RJ',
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

  if (route.type === 'cities-index') {
    const title = 'Todos os 92 Municípios do Rio de Janeiro (RJ) Atendidos | QUARTO SALA';
    const description =
      'Busque e acesse páginas dedicadas para todos os 92 municípios do Estado do Rio de Janeiro: Capital, Região Metropolitana, Baixada Fluminense, Região dos Lagos, Serrana, Norte, Noroeste, Médio Paraíba, Centro-Sul e Costa Verde.';
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Municípios do Estado do Rio de Janeiro Atendidos',
      description,
      url: canonicalUrl,
    };
    return { title, description, canonicalUrl, jsonLd };
  }

  if (route.type === 'services-index') {
    const title = 'Todos os Serviços Residenciais e Condominiais no RJ | QUARTO SALA';
    const description = `Confira todas as ${SERVICES.length} especialidades de serviços residenciais e condominiais no Estado do Rio de Janeiro: faxineira, eletricista, encanador, pintor, reformas, cuidadores e jardinagem.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Catálogo Completo de Serviços Residenciais no Rio de Janeiro',
      description,
      url: canonicalUrl,
    };
    return { title, description, canonicalUrl, jsonLd };
  }

  if (route.type === 'regions-index') {
    const title = 'Regiões e Municípios do Rio de Janeiro (RJ) | QUARTO SALA';
    const description = `Explore as ${REGIONS.length} regiões do Estado do Rio de Janeiro e todos os 92 municípios atendidos pela Quarto Sala com contato direto via WhatsApp.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Regiões do Estado do Rio de Janeiro Atendidas pela Quarto Sala',
      description,
      url: canonicalUrl,
    };
    return { title, description, canonicalUrl, jsonLd };
  }

  // Default Home
  return {
    title: 'QUARTO SALA Serviços Residenciais no Rio de Janeiro | Encontre Profissionais no RJ',
    description:
      'Contrate profissionais de confiança nos 92 municípios do Rio de Janeiro (RJ) para serviços residenciais e condominiais. Limpeza, elétrica, pintura, reformas e jardinagem direto via WhatsApp.',
    canonicalUrl: `${SITE_URL}/`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'QUARTO SALA Serviços Residenciais',
      description:
        'Plataforma de contratação direta de serviços residenciais e condominiais em todo o Estado do Rio de Janeiro. Limpeza, reformas, elétrica, hidráulica e cuidadores.',
      url: `${SITE_URL}/`,
      telephone: WHATSAPP_SCHEMA_TEL,
      email: CONTACT_EMAIL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Rio de Janeiro',
        addressRegion: 'RJ',
        addressCountry: 'BR',
      },
      priceRange: '$$',
      areaServed: 'Rio de Janeiro, RJ, BR',
    },
  };
}

export function useDocumentMeta(route) {
  useEffect(() => {
    const meta = getPageMetadata(route);
    document.title = meta.title;

    const setMetaTag = (selector, attr, value) => {
      const el = document.querySelector(selector);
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

    const ldScript = document.querySelector('script[type="application/ld+json"]');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(meta.jsonLd);
    }
  }, [route]);
}
