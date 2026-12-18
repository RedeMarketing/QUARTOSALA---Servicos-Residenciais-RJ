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
  isValidCombinedRoute,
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

  if (path === '/regioes/') {
    return { type: 'regions-index', path: '/regioes/' };
  }

  if (path === '/airbnb/') {
    return { type: 'airbnb-hub', path: '/airbnb/' };
  }

  const parts = path.split('/').filter(Boolean);

  // Match /servicos/:slug/ (strictly active catalog services)
  if (parts.length === 2 && parts[0].toLowerCase() === 'servicos') {
    const slug = parts[1].toLowerCase();
    const service = getServiceBySlug(slug);
    if (service) {
      return { type: 'service', path: `/servicos/${service.slug}/`, slug: service.slug, service };
    }
    return { type: 'not-found', path };
  }

  // Match /regioes/:slug/ (strictly the 9 RJ regions)
  if (parts.length === 2 && parts[0].toLowerCase() === 'regioes') {
    const slug = parts[1].toLowerCase();
    const region = getRegionBySlug(slug);
    if (region) {
      return { type: 'region', path: `/regioes/${region.slug}/`, slug: region.slug, region };
    }
    return { type: 'not-found', path };
  }

  // Match /rj/:citySlug/ (strictly the 92 real RJ municipalities)
  if (parts.length === 2 && parts[0].toLowerCase() === 'rj') {
    const citySlug = parts[1].toLowerCase();
    const cityInfo = getMunicipalityBySlug(citySlug);
    if (cityInfo) {
      return {
        type: 'city',
        path: `/rj/${cityInfo.citySlug}/`,
        citySlug: cityInfo.citySlug,
        cityInfo,
      };
    }
    return { type: 'not-found', path };
  }

  // Match /rj/:citySlug/:serviceSlug/ (strictly valid combined sitemap routes)
  if (parts.length === 3 && parts[0].toLowerCase() === 'rj') {
    const citySlug = parts[1].toLowerCase();
    const serviceSlug = parts[2].toLowerCase();
    const cityInfo = getMunicipalityBySlug(citySlug);
    const service = getServiceBySlug(serviceSlug);
    if (cityInfo && service && isValidCombinedRoute(cityInfo.citySlug, service.slug)) {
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
    return { type: 'not-found', path };
  }

  return { type: 'not-found', path };
}

export function getPageMetadata(route) {
  const ogImage = `${SITE_URL}/og-image.png`;

  if (route.type === 'not-found') {
    return {
      title: 'Página não encontrada (404) — QUARTO SALA Serviços Residenciais',
      description:
        'A página solicitada não foi encontrada no portal Quarto Sala Serviços Residenciais no Rio de Janeiro.',
      robots: 'noindex,nofollow',
      canonicalUrl: null,
      ogUrl: SITE_URL,
      ogImage,
      jsonLd: null,
    };
  }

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
        url: `${SITE_URL}/`,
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
    return { title, description, robots: 'index, follow', canonicalUrl, ogUrl: canonicalUrl, ogImage, jsonLd };
  }

  if (route.type === 'city') {
    const { cityInfo } = route;
    const title = `Serviços Residenciais em ${cityInfo.city} (RJ) | Orçamento WhatsApp — QUARTO SALA`;
    const description = `Contrate diaristas, eletricistas, encanadores, pintores, reformas, limpeza para Airbnb e serviços para condomínios em ${cityInfo.city} (${cityInfo.regionName} - RJ) com contato direto pelo WhatsApp.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Serviços Residenciais em ${cityInfo.city} (RJ)`,
      description,
      url: canonicalUrl,
      provider: {
        '@type': 'Organization',
        name: 'QUARTO SALA Serviços Residenciais',
        url: `${SITE_URL}/`,
        telephone: WHATSAPP_SCHEMA_TEL,
        email: CONTACT_EMAIL,
      },
      areaServed: {
        '@type': 'City',
        name: cityInfo.city,
      },
    };
    return { title, description, robots: 'index, follow', canonicalUrl, ogUrl: canonicalUrl, ogImage, jsonLd };
  }

  if (route.type === 'region') {
    const { region } = route;
    const title = `Serviços Residenciais na ${region.name} (RJ) | QUARTO SALA`;
    const description = `Encontre profissionais verificados na ${region.name}, Estado do Rio de Janeiro. Limpeza, elétrica, pintura, reformas e limpeza para Airbnb com contato direto via WhatsApp.`;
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
    return { title, description, robots: 'index, follow', canonicalUrl, ogUrl: canonicalUrl, ogImage, jsonLd };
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
        '@type': 'Organization',
        name: 'QUARTO SALA Serviços Residenciais',
        url: `${SITE_URL}/`,
        telephone: WHATSAPP_SCHEMA_TEL,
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
    return { title, description, robots: 'index, follow', canonicalUrl, ogUrl: canonicalUrl, ogImage, jsonLd };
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
    return { title, description, robots: 'index, follow', canonicalUrl, ogUrl: canonicalUrl, ogImage, jsonLd };
  }

  if (route.type === 'services-index') {
    const title = 'Todos os Serviços Residenciais e Condominiais no RJ | QUARTO SALA';
    const description = `Confira todas as ${SERVICES.length} especialidades de serviços residenciais, Airbnb e condominiais no Estado do Rio de Janeiro: faxineira, limpeza para Airbnb, eletricista, encanador, pintor, reformas e jardinagem.`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Catálogo Completo de Serviços Residenciais no Rio de Janeiro',
      description,
      url: canonicalUrl,
    };
    return { title, description, robots: 'index, follow', canonicalUrl, ogUrl: canonicalUrl, ogImage, jsonLd };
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
    return { title, description, robots: 'index, follow', canonicalUrl, ogUrl: canonicalUrl, ogImage, jsonLd };
  }

  if (route.type === 'airbnb-hub') {
    const title = 'Serviços de Limpeza, Enxoval e Manutenção para Airbnb no RJ | QUARTO SALA';
    const description =
      'Especialistas em limpeza turnover para Airbnb, troca de enxoval, reposição de amenities, vistoria fotográfica e manutenção expressa nos 92 municípios do Rio de Janeiro. Contato direto via WhatsApp.';
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Serviços para Airbnb no Rio de Janeiro (RJ)',
      serviceType: 'Limpeza para Airbnb / Turnover',
      description,
      url: canonicalUrl,
      provider: {
        '@type': 'Organization',
        name: 'QUARTO SALA Serviços Residenciais',
        url: `${SITE_URL}/`,
        telephone: WHATSAPP_SCHEMA_TEL,
        email: CONTACT_EMAIL,
      },
      areaServed: {
        '@type': 'State',
        name: 'Rio de Janeiro',
      },
    };
    return { title, description, robots: 'index, follow', canonicalUrl, ogUrl: canonicalUrl, ogImage, jsonLd };
  }

  // Default Home
  return {
    title: 'QUARTO SALA Serviços Residenciais no Rio de Janeiro | Encontre Profissionais no RJ',
    description:
      'Contrate profissionais de confiança nos 92 municípios do Rio de Janeiro (RJ) para serviços residenciais e condominiais. Limpeza, elétrica, pintura, reformas e jardinagem direto via WhatsApp.',
    robots: 'index, follow',
    canonicalUrl: `${SITE_URL}/`,
    ogUrl: `${SITE_URL}/`,
    ogImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'QUARTO SALA Serviços Residenciais',
      description:
        'Plataforma de contratação direta de serviços residenciais, Airbnb e condominiais em todo o Estado do Rio de Janeiro. Limpeza, reformas, elétrica, hidráulica e jardinagem.',
      url: `${SITE_URL}/`,
      logo: ogImage,
      telephone: WHATSAPP_SCHEMA_TEL,
      email: CONTACT_EMAIL,
      areaServed: {
        '@type': 'State',
        name: 'Rio de Janeiro',
      },
    },
  };
}

export function useDocumentMeta(route) {
  useEffect(() => {
    const meta = getPageMetadata(route);
    document.title = meta.title;

    const setMetaTag = (selector, attr, value, createTag, createAttrs) => {
      let el = document.querySelector(selector);
      if (!el && createTag) {
        el = document.createElement(createTag);
        Object.entries(createAttrs || {}).forEach(([k, v]) => el.setAttribute(k, v));
        document.head.appendChild(el);
      }
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    setMetaTag('meta[name="robots"]', 'content', meta.robots, 'meta', { name: 'robots' });
    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);
    setMetaTag('meta[property="og:url"]', 'content', meta.ogUrl);
    setMetaTag('meta[property="og:image"]', 'content', meta.ogImage);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);
    setMetaTag('meta[name="twitter:image"]', 'content', meta.ogImage);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (meta.canonicalUrl) {
      if (canonicalEl) {
        canonicalEl.setAttribute('href', meta.canonicalUrl);
      } else {
        const link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        link.setAttribute('href', meta.canonicalUrl);
        document.head.appendChild(link);
      }
    } else if (canonicalEl) {
      canonicalEl.remove();
    }

    const ldScript = document.querySelector('script[type="application/ld+json"]');
    if (meta.jsonLd) {
      if (ldScript) {
        ldScript.textContent = JSON.stringify(meta.jsonLd);
      } else {
        const script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.textContent = JSON.stringify(meta.jsonLd);
        document.head.appendChild(script);
      }
    } else if (ldScript) {
      ldScript.textContent = '';
    }
  }, [route]);
}
