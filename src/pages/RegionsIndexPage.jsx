import React from 'react';
import { ArrowLeft, ArrowUpRight, ChevronRight, Compass, MapPin } from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { REGIONS } from '../data/catalog.js';

export default function RegionsIndexPage() {
  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-[#2B6E4F]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#2B6E4F] font-bold">Regiões do Brasil</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0f172a] tracking-tight">
            Regiões e Cidades Atendidas no Brasil
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl font-medium">
            Selecione uma região brasileira para acessar sua página específica com estados atendidos, cidades destaque e contratação direta via WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REGIONS.map((reg) => (
            <div
              key={reg.slug}
              className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2B6E4F] bg-emerald-50 px-3 py-1 rounded-full">
                    {reg.badge}
                  </span>
                  <Compass className="w-5 h-5 text-[#2B6E4F]" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#0f172a]">
                  Região {reg.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{reg.shortDesc}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {reg.featuredCities.slice(0, 6).map((c) => (
                    <span
                      key={c.citySlug}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-100 text-slate-600 inline-flex items-center gap-1"
                    >
                      <MapPin className="w-3 h-3 text-[#2B6E4F]" /> {c.city} ({c.state})
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to={`/regioes/${reg.slug}`}
                className="w-full py-3.5 px-5 rounded-xl bg-[#2B6E4F] hover:bg-[#20533c] text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                Acessar Página da Região {reg.name} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#2B6E4F]">
          <ArrowLeft className="w-3.5 h-3.5" /> Voltar para a página inicial
        </Link>
      </div>
    </div>
  );
}
