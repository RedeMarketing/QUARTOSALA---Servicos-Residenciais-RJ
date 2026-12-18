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
    <div className="pt-[156px] sm:pt-[176px] lg:pt-[184px] pb-20 bg-[#FAF9F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-[#1F5E3B]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#1F5E3B] font-bold">Municípios do Rio de Janeiro (RJ)</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
            Todos os 92 Municípios do Estado do Rio de Janeiro
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl font-medium">
            Encontre e acesse a página exclusiva de cada um dos 92 municípios do Rio de Janeiro com profissionais para
            serviços residenciais e condominiais com contato direto via WhatsApp.
          </p>
        </div>

        {/* Search & Region Filter Bar */}
        <div className="bg-white border border-stone-200/80 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar município do RJ (ex: Maricá, Niterói, Cabo Frio, Volta Redonda, Campos)..."
                className="w-full bg-[#FAF9F5] border border-stone-200 rounded-xl pl-11 pr-4 py-3 text-xs sm:text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
              />
            </div>
            <div className="text-xs font-bold text-[#1F5E3B] bg-[#EFF6F1] px-4 py-3 rounded-xl shrink-0 text-center">
              {filteredCities.length} de {allCities.length} municípios
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedRegion('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                selectedRegion === 'all'
                  ? 'bg-[#1F5E3B] text-white'
                  : 'bg-[#FAF9F5] text-slate-600 hover:bg-[#EFF6F1] border border-stone-200'
              }`}
            >
              Todas as Regiões do RJ ({allCities.length})
            </button>
            {REGIONS.map((reg) => (
              <button
                key={reg.slug}
                type="button"
                onClick={() => setSelectedRegion(reg.slug)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  selectedRegion === reg.slug
                    ? 'bg-[#1F5E3B] text-white'
                    : 'bg-[#FAF9F5] text-slate-600 hover:bg-[#EFF6F1] border border-stone-200'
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
              className="bg-white hover:bg-[#EFF6F1] border border-stone-200/80 hover:border-[#1F5E3B]/40 rounded-2xl p-4 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5 overflow-hidden">
                <MapPin className="w-4 h-4 text-[#1F5E3B] shrink-0" />
                <div className="truncate">
                  <p className="text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#1F5E3B] truncate">
                    {city.city}
                  </p>
                  <span className="text-[11px] text-slate-500 font-medium block truncate">
                    {city.regionName} · RJ
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#1F5E3B] shrink-0 ml-2" />
            </Link>
          ))}
        </div>

        {filteredCities.length === 0 && (
          <div className="bg-white border border-stone-200/80 rounded-3xl p-10 text-center space-y-2">
            <p className="text-sm font-bold text-[#0F172A]">
              Nenhum município encontrado para "{query}".
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedRegion('all');
              }}
              className="text-xs font-bold text-[#1F5E3B] hover:underline cursor-pointer"
            >
              Limpar filtro e mostrar todos os 92 municípios
            </button>
          </div>
        )}

        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#1F5E3B]">
          <ArrowLeft className="w-3.5 h-3.5" /> Voltar para a página inicial
        </Link>
      </div>
    </div>
  );
}
