import React, { useState } from 'react';
import { MapPin, Compass, ArrowUpRight, Search } from 'lucide-react';
import { REGIONS, LOCAL_SERVICE_LINKS, getAllCitiesFlat } from '../data/catalog.js';
import { Link } from '../utils/navigation.jsx';

export default function CityLinksGrid() {
  const [activeRegionSlug, setActiveRegionSlug] = useState('regiao-metropolitana');
  const [searchFilter, setSearchFilter] = useState('');

  const allCities = getAllCitiesFlat();
  const currentRegion = REGIONS.find((r) => r.slug === activeRegionSlug) || REGIONS[0];
  const currentLocalLinks = LOCAL_SERVICE_LINKS[activeRegionSlug] || [];

  const normalize = (str) =>
    str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const normalizedFilter = normalize(searchFilter.trim());

  // When typing in search, filter across ALL 92 RJ municipalities; otherwise show selected region's municipalities
  const displayedMunicipalities = normalizedFilter
    ? allCities.filter(
        (c) =>
          normalize(c.city).includes(normalizedFilter) ||
          normalize(c.regionName).includes(normalizedFilter)
      )
    : currentRegion.featuredCities;

  return (
    <section id="cidades-rj" className="py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#2B6E4F] bg-emerald-100/60 px-3 py-1 rounded-full flex items-center gap-1.5 w-max">
              <MapPin className="w-3.5 h-3.5" /> Estado do Rio de Janeiro (RJ)
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] tracking-tight mt-4">
              Atendimento nos 92 Municípios do RJ
            </h2>
            <p className="text-slate-500 font-medium text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed">
              Cada município do Rio de Janeiro possui uma página dedicada e buscável para você encontrar profissionais
              verificados e solicitar orçamento direto pelo WhatsApp.
            </p>
          </div>

          <Link
            to="/rj"
            className="font-mono text-xs text-[#2B6E4F] hover:underline font-bold shrink-0"
          >
            📍 VER DIRETÓRIO COMPLETO DE 92 MUNICÍPIOS DO RJ →
          </Link>
        </div>

        {/* Dedicated RJ Subregion Selector Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-8">
          {REGIONS.map((reg) => {
            const isActive = activeRegionSlug === reg.slug && !normalizedFilter;
            return (
              <div key={reg.slug} className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveRegionSlug(reg.slug);
                    setSearchFilter('');
                  }}
                  className={`py-3 px-3.5 rounded-2xl font-bold text-xs tracking-wide transition-all cursor-pointer outline-none border flex items-center justify-center gap-1.5 text-center ${
                    isActive
                      ? 'bg-[#2B6E4F] text-white border-[#2B6E4F] shadow-sm'
                      : 'bg-white hover:bg-slate-100 text-[#0f172a] border-slate-200'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5 shrink-0 opacity-85" />
                  <span className="truncate">{reg.name}</span>
                </button>
                <Link
                  to={`/regioes/${reg.slug}`}
                  className="text-center text-[10px] font-bold text-[#2B6E4F] hover:underline"
                >
                  Página {reg.name} ({reg.featuredCities.length}) →
                </Link>
              </div>
            );
          })}
        </div>

        {/* Main Interactive + Crawlable Container */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">
          {/* Top filter row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <span className="text-[10px] bg-emerald-50 text-[#2B6E4F] py-1 px-3 rounded-full uppercase font-bold tracking-widest">
                {normalizedFilter
                  ? `Busca Global no RJ (${displayedMunicipalities.length} municípios)`
                  : `${currentRegion.name} (${currentRegion.featuredCities.length} municípios)`}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] mt-2 flex items-center gap-3 flex-wrap">
                <span>
                  {normalizedFilter
                    ? `Resultados para "${searchFilter}"`
                    : `Municípios da ${currentRegion.name}`}
                </span>
                {!normalizedFilter && (
                  <Link
                    to={`/regioes/${currentRegion.slug}`}
                    className="text-xs font-bold text-[#2B6E4F] bg-emerald-50 hover:bg-emerald-100 px-3 py-1 rounded-full transition-colors"
                  >
                    Abrir página da região →
                  </Link>
                )}
              </h3>
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar entre os 92 municípios do RJ..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Dedicated Municipality Pages Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-6">
            {displayedMunicipalities.map((city) => (
              <Link
                key={city.citySlug}
                to={`/rj/${city.citySlug}`}
                title={`Serviços Residenciais em ${city.city} (RJ)`}
                className="bg-slate-50 hover:bg-emerald-50/70 p-3.5 rounded-2xl border border-slate-200/70 hover:border-emerald-300 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <MapPin className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors shrink-0" />
                  <div className="truncate">
                    <p className="text-xs font-bold text-slate-800 group-hover:text-[#2B6E4F] transition-colors truncate">
                      {city.city} (RJ)
                    </p>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {city.regionName || currentRegion.name} • {city.price}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                  {city.isCapital ? (
                    <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                      CAPITAL
                    </span>
                  ) : (
                    <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-slate-200 text-slate-600">
                      RJ
                    </span>
                  )}
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                </div>
              </Link>
            ))}
          </div>

          {displayedMunicipalities.length === 0 && (
            <p className="text-xs text-slate-500 font-semibold text-center py-6">
              Nenhum município do RJ encontrado para "{searchFilter}".
            </p>
          )}

          {/* Featured local service links for the active region */}
          {!normalizedFilter && currentLocalLinks.length > 0 && (
            <div className="mt-8 pt-6 border-t border-slate-100">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
                Serviços Populares na {currentRegion.name}:
              </h4>
              <div className="flex flex-wrap gap-2">
                {currentLocalLinks.map((item, idx) => (
                  <Link
                    key={`${item.citySlug}-${item.serviceSlug}-${idx}`}
                    to={`/rj/${item.citySlug}/${item.serviceSlug}`}
                    className="text-xs font-semibold text-slate-600 hover:text-[#2B6E4F] hover:underline bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100"
                  >
                    {item.service} em {item.city}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Always-rendered crawlable directory of ALL 92 RJ Municipalities */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-600" /> Índice Completo dos 92 Municípios do Rio de Janeiro (RJ):
            </h4>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold text-slate-600">
              {allCities.map((city) => (
                <Link
                  key={city.citySlug}
                  to={`/rj/${city.citySlug}`}
                  className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100"
                >
                  {city.city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
