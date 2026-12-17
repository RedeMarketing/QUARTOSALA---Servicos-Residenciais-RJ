import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronRight, MapPin, Search } from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { REGIONS, getAllCitiesFlat } from '../data/catalog.js';

export default function CitiesIndexPage() {
  const [query, setQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const allCities = getAllCitiesFlat();

  const normalize = (str) =>
    str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const filteredCities = allCities.filter((city) => {
    const matchesRegion = selectedRegion === 'all' || city.regionSlug === selectedRegion;
    if (!matchesRegion) return false;
    if (!query.trim()) return true;
    const q = normalize(query.trim());
    return normalize(city.city).includes(q) || normalize(city.regionName).includes(q);
  });

  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-[#2B6E4F]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#2B6E4F] font-bold">Municípios do Rio de Janeiro (RJ)</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0f172a] tracking-tight">
            Todos os 92 Municípios do Estado do Rio de Janeiro
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl font-medium">
            Encontre e acesse a página exclusiva de cada um dos 92 municípios do Rio de Janeiro com profissionais para
            serviços residenciais e condominiais com contato direto via WhatsApp.
          </p>
        </div>

        {/* Search & Region Filter Bar */}
        <div className="bg-white border border-slate-100 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar município do RJ (ex: Maricá, Niterói, Cabo Frio, Volta Redonda, Campos)..."
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] focus:bg-white transition-colors"
              />
            </div>
            <div className="text-xs font-extrabold text-[#2B6E4F] bg-emerald-50 px-4 py-3 rounded-2xl shrink-0 text-center">
              {filteredCities.length} de {allCities.length} municípios
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedRegion('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                selectedRegion === 'all'
                  ? 'bg-[#2B6E4F] text-white'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Todas as Regiões do RJ ({allCities.length})
            </button>
            {REGIONS.map((reg) => (
              <button
                key={reg.slug}
                type="button"
                onClick={() => setSelectedRegion(reg.slug)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  selectedRegion === reg.slug
                    ? 'bg-[#2B6E4F] text-white'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {reg.name} ({reg.featuredCities.length})
              </button>
            ))}
          </div>
        </div>

        {/* Crawlable 92 Municipalities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredCities.map((city) => (
            <Link
              key={city.citySlug}
              to={`/rj/${city.citySlug}`}
              className="bg-white hover:bg-emerald-50/70 border border-slate-200/70 hover:border-emerald-300 rounded-2xl p-4 transition-all flex items-center justify-between group shadow-xs"
            >
              <div className="flex items-center gap-2.5 overflow-hidden">
                <MapPin className="w-4 h-4 text-[#2B6E4F] shrink-0" />
                <div className="truncate">
                  <p className="text-xs sm:text-sm font-extrabold text-slate-800 group-hover:text-[#2B6E4F] truncate">
                    {city.city}
                  </p>
                  <span className="text-[10px] text-slate-400 font-semibold block truncate">
                    {city.regionName} • RJ
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#2B6E4F] shrink-0 ml-2" />
            </Link>
          ))}
        </div>

        {filteredCities.length === 0 && (
          <div className="bg-white border border-slate-100 rounded-3xl p-10 text-center space-y-2">
            <p className="text-sm font-bold text-slate-700">
              Nenhum município encontrado para "{query}".
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedRegion('all');
              }}
              className="text-xs font-extrabold text-[#2B6E4F] hover:underline cursor-pointer"
            >
              Limpar filtro e mostrar todos os 92 municípios
            </button>
          </div>
        )}

        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#2B6E4F]">
          <ArrowLeft className="w-3.5 h-3.5" /> Voltar para a página inicial
        </Link>
      </div>
    </div>
  );
}
