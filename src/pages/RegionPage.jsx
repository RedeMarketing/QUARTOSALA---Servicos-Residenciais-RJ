import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Compass,
  MapPin,
} from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { REGIONS, SERVICES, LOCAL_SERVICE_LINKS } from '../data/catalog.js';
import WhatsAppQuoteBox from '../components/WhatsAppQuoteBox.jsx';

export default function RegionPage({ region }) {
  const localLinks = LOCAL_SERVICE_LINKS[region.slug] || [];
  const otherRegions = REGIONS.filter((r) => r.slug !== region.slug);

  return (
    <div className="pt-[156px] sm:pt-[176px] lg:pt-[184px] pb-20 bg-[#FAF9F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8 flex-wrap">
          <Link to="/" className="hover:text-[#1F5E3B]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to="/regioes" className="hover:text-[#1F5E3B]">
            Regiões do RJ
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#1F5E3B] font-bold">{region.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Main Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
              <div className="flex items-start gap-4">
                <span className="bg-[#EFF6F1] text-[#1F5E3B] w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <Compass className="w-6 h-6" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
                    {region.badge} · Rio de Janeiro
                  </p>
                  <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mt-1.5 leading-tight">
                    Serviços Residenciais na {region.name} (RJ)
                  </h1>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                {region.fullDesc}
              </p>

              <div className="space-y-2.5 pt-2 border-t border-stone-200/80">
                {region.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700 pt-1">
                    <CheckCircle2 className="w-4 h-4 text-[#1F5E3B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* All Municipalities in this RJ Region */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="font-display text-xl font-extrabold text-[#0F172A]">
                Municípios Atendidos na {region.name} ({region.featuredCities.length})
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Clique em qualquer município abaixo para abrir sua página dedicada com todos os {SERVICES.length} serviços disponíveis na cidade:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {region.featuredCities.map((city) => (
                  <Link
                    key={city.citySlug}
                    to={`/rj/${city.citySlug}`}
                    className="p-4 rounded-2xl bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 hover:border-[#1F5E3B]/40 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#1F5E3B] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#1F5E3B]" />
                        {city.city} (RJ)
                      </p>
                      <span className="text-[11px] text-slate-500 font-medium">
                        Estimativa média: {city.price}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#1F5E3B]" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Direct City + Service links in this RJ region */}
            {localLinks.length > 0 && (
              <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
                <h2 className="font-display text-xl font-extrabold text-[#0F172A]">
                  Serviços Populares na {region.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {localLinks.map((item, idx) => (
                    <Link
                      key={`${item.citySlug}-${item.serviceSlug}-${idx}`}
                      to={`/rj/${item.citySlug}/${item.serviceSlug}`}
                      className="p-3 rounded-xl bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 hover:border-[#1F5E3B]/40 text-xs font-bold text-slate-700 hover:text-[#1F5E3B] flex items-center justify-between transition-all"
                    >
                      <span>
                        {item.service} em {item.city} (RJ)
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <WhatsAppQuoteBox
              heading={`Contratar na ${region.name}`}
              subheading={`Solicite orçamento direto via WhatsApp com profissionais atuando na ${region.name} (RJ).`}
            />

            {/* Services Links */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                Serviços Disponíveis na Região
              </h3>
              <div className="flex flex-wrap gap-2">
                {SERVICES.slice(0, 12).map((srv) => (
                  <Link
                    key={srv.slug}
                    to={`/servicos/${srv.slug}`}
                    className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200 text-slate-700 hover:text-[#1F5E3B] transition-colors"
                  >
                    {srv.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Other RJ Regions */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                Outras Regiões do Rio de Janeiro
              </h3>
              <div className="space-y-2">
                {otherRegions.map((reg) => (
                  <Link
                    key={reg.slug}
                    to={`/regioes/${reg.slug}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 text-xs font-bold text-slate-700 hover:text-[#1F5E3B] transition-all"
                  >
                    <span>
                      {reg.name} ({reg.featuredCities.length} cidades)
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#1F5E3B]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Voltar para a página inicial
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
