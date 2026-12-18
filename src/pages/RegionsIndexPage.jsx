import React from 'react';
import { ArrowLeft, ArrowUpRight, ChevronRight, Compass, MapPin } from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { REGIONS } from '../data/catalog.js';

export default function RegionsIndexPage() {
  return (
    <div className="pt-[156px] sm:pt-[176px] lg:pt-[184px] pb-20 bg-[#FAF9F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-[#1F5E3B]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#1F5E3B] font-bold">Regiões do Rio de Janeiro</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
                Regiões e 92 Municípios do Rio de Janeiro (RJ)
              </h1>
              <p className="text-slate-600 text-sm sm:text-base max-w-3xl font-medium mt-3">
                Selecione uma das 9 regiões do Estado do Rio de Janeiro para ver todos os municípios atendidos ou busque
                diretamente pelo nome da sua cidade.
              </p>
            </div>
            <Link
              to="/rj"
              className="bg-[#1F5E3B] hover:bg-[#17492E] text-white text-xs font-bold uppercase tracking-wider px-5 py-3.5 rounded-xl shrink-0 inline-flex items-center gap-2 transition-colors"
            >
              <MapPin className="w-4 h-4" /> Buscar entre os 92 Municípios →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REGIONS.map((reg) => (
            <div
              key={reg.slug}
              className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
                    {reg.featuredCities.length} Municípios
                  </span>
                  <Compass className="w-5 h-5 text-[#1F5E3B]" />
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                  {reg.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{reg.shortDesc}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {reg.featuredCities.map((c) => (
                    <Link
                      key={c.citySlug}
                      to={`/rj/${c.citySlug}`}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 hover:border-[#1F5E3B]/40 text-slate-700 hover:text-[#1F5E3B] inline-flex items-center gap-1 transition-colors"
                    >
                      <MapPin className="w-3 h-3 text-[#1F5E3B]" /> {c.city}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to={`/regioes/${reg.slug}`}
                className="w-full py-3.5 px-5 rounded-xl bg-[#1F5E3B] hover:bg-[#17492E] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                Abrir {reg.name} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#1F5E3B]">
          <ArrowLeft className="w-3.5 h-3.5" /> Voltar para a página inicial
        </Link>
      </div>
    </div>
  );
}
