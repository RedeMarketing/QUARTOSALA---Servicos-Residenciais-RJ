import React, { useState } from 'react';
import { MapPin, Globe, Compass, ArrowUpRight, Search } from 'lucide-react';
import { REGIONS, LOCAL_SERVICE_LINKS } from '../data/catalog.js';
import { Link } from '../utils/navigation.jsx';

export default function CityLinksGrid() {
  const [activeRegionSlug, setActiveRegionSlug] = useState('sudeste');
  const [searchFilter, setSearchFilter] = useState('');

  const currentRegion = REGIONS.find((r) => r.slug === activeRegionSlug) || REGIONS[0];
  const currentLinks = LOCAL_SERVICE_LINKS[activeRegionSlug] || [];

  const filteredLinks = currentLinks.filter((l) =>
    searchFilter
      ? l.city.toLowerCase().includes(searchFilter.toLowerCase()) ||
        l.service.toLowerCase().includes(searchFilter.toLowerCase()) ||
        l.state.toLowerCase().includes(searchFilter.toLowerCase())
      : true
  );

  return (
    <section id="cidades-brasil" className="py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#2B6E4F] bg-emerald-100/60 px-3 py-1 rounded-full flex items-center gap-1.5 w-max">
              <Globe className="w-3.5 h-3.5" /> Diretório Nacional de Serviços
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] tracking-tight mt-4">
              Encontre Especialistas na Sua Região
            </h2>
            <p className="text-slate-500 font-medium text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed">
              Cada região do Brasil e cada cidade possuem páginas específicas para você encontrar profissionais verificados e solicitar orçamentos direto via WhatsApp.
            </p>
          </div>

          <Link
            to="/regioes"
            className="font-mono text-xs text-[#2B6E4F] hover:underline font-bold shrink-0"
          >
            📍 VER TODAS AS 5 REGIÕES DO BRASIL →
          </Link>
        </div>

        {/* Dedicated Region Page Cards (Always rendered & crawlable) */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-8">
          {REGIONS.map((reg) => {
            const isActive = activeRegionSlug === reg.slug;
            return (
              <div key={reg.slug} className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveRegionSlug(reg.slug);
                    setSearchFilter('');
                  }}
                  className={`py-3.5 px-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer outline-none border flex items-center justify-center gap-2 ${
                    isActive
                      ? 'bg-[#2B6E4F] text-white border-[#2B6E4F] shadow-sm'
                      : 'bg-white hover:bg-slate-100 text-[#0f172a] border-slate-200'
                  }`}
                >
                  <Compass className="w-4 h-4 shrink-0 opacity-85" />
                  {reg.name}
                </button>
                <Link
                  to={`/regioes/${reg.slug}`}
                  className="text-center text-[10px] font-bold text-[#2B6E4F] hover:underline"
                >
                  Página {reg.name} →
                </Link>
              </div>
            );
          })}
        </div>

        {/* Content Box */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">
          {/* Top filter row inside the region */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <span className="text-[10px] bg-emerald-50 text-[#2B6E4F] py-1 px-3 rounded-full uppercase font-bold tracking-widest">
                Região {currentRegion.name} ({currentRegion.badge})
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] mt-2 flex items-center gap-3 flex-wrap">
                <span>Links Rápidos e Páginas Locais</span>
                <Link
                  to={`/regioes/${currentRegion.slug}`}
                  className="text-xs font-bold text-[#2B6E4F] bg-emerald-50 hover:bg-emerald-100 px-3 py-1 rounded-full transition-colors"
                >
                  Abrir página da Região {currentRegion.name} →
                </Link>
              </h3>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filtrar por cidade ou serviço..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Static, crawlable link grid with real hrefs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-6">
            {filteredLinks.map((item, index) => {
              const linkHref = `/${item.state.toLowerCase()}/${item.citySlug}/${item.serviceSlug}`;
              return (
                <Link
                  key={`${item.citySlug}-${item.serviceSlug}-${index}`}
                  to={linkHref}
                  title={`${item.service} em ${item.city} (${item.state})`}
                  className="bg-slate-50 hover:bg-emerald-50/70 p-3.5 rounded-2xl border border-slate-200/70 hover:border-emerald-300 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <MapPin className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors shrink-0" />
                    <div className="truncate">
                      <p className="text-xs font-bold text-slate-800 group-hover:text-[#2B6E4F] transition-colors truncate">
                        {item.service} em {item.city}
                      </p>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {item.city}, {item.state}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {item.isCapital ? (
                      <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                        {item.state} CAP
                      </span>
                    ) : (
                      <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-slate-200 text-slate-600">
                        {item.state}
                      </span>
                    )}
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Crawler-friendly complete index of highlighted cities across all 5 regions */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-600" /> Cobertura Rápida em Cidades Destaque:
            </h4>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
              <Link to="/rj/marica/eletricista" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Maricá (RJ)
              </Link>
              <Link to="/rj/niteroi/faxineira" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Niterói (RJ)
              </Link>
              <Link to="/rj/rio-de-janeiro/eletricista" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Rio de Janeiro (RJ)
              </Link>
              <Link to="/sp/sao-paulo/faxineira" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                São Paulo (SP)
              </Link>
              <Link to="/sp/campinas/pintor" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Campinas (SP)
              </Link>
              <Link to="/sp/santos/higienizacao-estofados" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Santos (SP)
              </Link>
              <Link to="/mg/belo-horizonte/cuidador-idosos" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Belo Horizonte (MG)
              </Link>
              <Link to="/es/vitoria/eletricista" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Vitória (ES)
              </Link>
              <Link to="/pr/curitiba/faxineira" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Curitiba (PR)
              </Link>
              <Link to="/rs/porto-alegre/encanador" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Porto Alegre (RS)
              </Link>
              <Link to="/sc/florianopolis/reforma-residencial" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Florianópolis (SC)
              </Link>
              <Link to="/df/brasilia/faxineira" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Brasília (DF)
              </Link>
              <Link to="/go/goiania/eletricista" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Goiânia (GO)
              </Link>
              <Link to="/ba/salvador/faxineira" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Salvador (BA)
              </Link>
              <Link to="/ce/fortaleza/ar-condicionado" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Fortaleza (CE)
              </Link>
              <Link to="/pe/recife/limpeza-condominio" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Recife (PE)
              </Link>
              <Link to="/am/manaus/ar-condicionado" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Manaus (AM)
              </Link>
              <Link to="/pa/belem/faxineira" className="hover:text-[#2B6E4F] hover:underline bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                Belém (PA)
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
