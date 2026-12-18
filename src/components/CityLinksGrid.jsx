import React, { useState } from 'react';
import { MapPin, ArrowUpRight, Search } from 'lucide-react';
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

  const displayedMunicipalities = normalizedFilter
    ? allCities.filter(
        (c) =>
          normalize(c.city).includes(normalizedFilter) ||
          normalize(c.regionName).includes(normalizedFilter)
      )
    : currentRegion.featuredCities;

  return (
    <section id="cidades-rj" className="py-16 sm:py-24 bg-white border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 sm:mb-12 gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1F5E3B]">
              Estado do Rio de Janeiro · Cobertura Estadual
            </p>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight mt-2 leading-tight">
              Atendimento nos 92 Municípios do RJ
            </h2>
            <p className="text-slate-600 font-medium text-sm sm:text-base mt-2.5 max-w-2xl leading-relaxed">
              Cada município do Rio de Janeiro possui página dedicada para você encontrar profissionais verificados e
              solicitar orçamento direto pelo WhatsApp.
            </p>
          </div>

          <Link
            to="/rj"
            className="text-xs font-bold uppercase tracking-wider text-[#1F5E3B] hover:text-[#17492E] hover:underline shrink-0 inline-flex items-center gap-1"
          >
            Ver diretório de 92 municípios <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Dedicated RJ Subregion Tabs */}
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
                  className={`py-3 px-3.5 rounded-xl font-bold text-xs tracking-wide transition-all cursor-pointer outline-none border flex items-center justify-center text-center ${
                    isActive
                      ? 'bg-[#1F5E3B] text-white border-[#1F5E3B] shadow-xs'
                      : 'bg-[#FAF9F5] hover:bg-[#EFF6F1] text-[#0F172A] border-stone-200/90'
                  }`}
                >
                  <span className="truncate">{reg.name}</span>
                </button>
                <Link
                  to={`/regioes/${reg.slug}`}
                  className="text-center text-[11px] font-semibold text-slate-500 hover:text-[#1F5E3B] transition-colors"
                >
                  {reg.name} ({reg.featuredCities.length}) →
                </Link>
              </div>
            );
          })}
        </div>

        {/* Main Interactive + Crawlable Container */}
        <div className="bg-[#FAF9F5] border border-stone-200/80 rounded-3xl p-6 sm:p-8">
          {/* Top filter row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-stone-200/80">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
                {normalizedFilter
                  ? `Busca Global no RJ · ${displayedMunicipalities.length} municípios`
                  : `${currentRegion.name} · ${currentRegion.featuredCities.length} municípios`}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-1.5 flex items-center gap-3 flex-wrap">
                <span>
                  {normalizedFilter
                    ? `Resultados para "${searchFilter}"`
                    : `Municípios da ${currentRegion.name}`}
                </span>
                {!normalizedFilter && (
                  <Link
                    to={`/regioes/${currentRegion.slug}`}
                    className="text-xs font-bold text-[#1F5E3B] hover:underline"
                  >
                    Abrir página da região →
                  </Link>
                )}
              </h3>
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar entre os 92 municípios do RJ..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full bg-white border border-stone-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] transition-colors"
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
                className="bg-white hover:bg-[#EFF6F1]/70 p-4 rounded-2xl border border-stone-200/80 hover:border-[#1F5E3B]/50 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <MapPin className="w-4 h-4 text-[#1F5E3B] shrink-0" />
                  <div className="truncate">
                    <p className="text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#1F5E3B] transition-colors truncate">
                      {city.city} (RJ)
                    </p>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {city.regionName || currentRegion.name} · {city.price}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    {city.isCapital ? 'Capital' : 'RJ'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#1F5E3B] transition-colors" />
                </div>
              </Link>
            ))}
          </div>

          {displayedMunicipalities.length === 0 && (
            <p className="text-xs text-slate-600 font-semibold text-center py-6">
              Nenhum município do RJ encontrado para "{searchFilter}".
            </p>
          )}

          {/* Featured local service links for the active region */}
          {!normalizedFilter && currentLocalLinks.length > 0 && (
            <div className="mt-8 pt-6 border-t border-stone-200/80">
              <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 mb-3">
                Serviços Populares na {currentRegion.name}
              </h4>
              <div className="flex flex-wrap gap-2">
                {currentLocalLinks.map((item, idx) => (
                  <Link
                    key={`${item.citySlug}-${item.serviceSlug}-${idx}`}
                    to={`/rj/${item.citySlug}/${item.serviceSlug}`}
                    className="text-xs font-semibold text-slate-700 hover:text-[#1F5E3B] bg-white hover:bg-[#EFF6F1] px-3 py-1.5 rounded-lg border border-stone-200/80 hover:border-[#1F5E3B]/40 transition-colors"
                  >
                    {item.service} em {item.city}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Always-rendered crawlable directory of ALL 92 RJ Municipalities */}
          <div className="mt-8 pt-6 border-t border-stone-200/80">
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 mb-3 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#1F5E3B]" /> Índice Completo dos 92 Municípios do Rio de Janeiro (RJ)
            </h4>
            <div className="flex flex-wrap gap-1.5 text-xs font-medium text-slate-700">
              {allCities.map((city) => (
                <Link
                  key={city.citySlug}
                  to={`/rj/${city.citySlug}`}
                  className="hover:text-[#1F5E3B] bg-white hover:bg-[#EFF6F1] px-2.5 py-1 rounded-lg border border-stone-200/80 transition-colors"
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
