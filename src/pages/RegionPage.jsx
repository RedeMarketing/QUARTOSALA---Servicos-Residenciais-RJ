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
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8 flex-wrap">
          <Link to="/" className="hover:text-[#2B6E4F]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to="/regioes" className="hover:text-[#2B6E4F]">
            Regiões
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#2B6E4F] font-bold">Região {region.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Main Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <span className="bg-emerald-50 text-[#2B6E4F] w-14 h-14 rounded-2xl flex items-center justify-center">
                  <Compass className="w-7 h-7" />
                </span>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2B6E4F] bg-emerald-50 px-3 py-1 rounded-full">
                    {region.badge}
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
                    Serviços Residenciais na Região {region.name}
                  </h1>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                {region.fullDesc}
              </p>

              <div className="space-y-2.5 pt-2">
                {region.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#2B6E4F] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* States covered */}
              <div className="pt-4 border-t border-slate-100">
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 mb-3">
                  Estados Atendidos na Região {region.name}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {region.stateNames.map((st, idx) => (
                    <span
                      key={st}
                      className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700"
                    >
                      {st} ({region.states[idx]})
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Featured Cities in this Region */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="text-xl font-extrabold text-[#0f172a]">
                Principais Cidades Atendidas no {region.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {region.featuredCities.map((city) => (
                  <Link
                    key={`${city.state}-${city.citySlug}`}
                    to={`/${city.state.toLowerCase()}/${city.citySlug}/faxineira`}
                    className="p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/70 hover:border-emerald-300 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-extrabold text-slate-800 group-hover:text-[#2B6E4F] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#2B6E4F]" />
                        {city.city} ({city.state})
                      </p>
                      <span className="text-[11px] text-slate-500 font-medium">
                        Estimativa média: {city.price}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#2B6E4F]" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Direct City + Service links in this region */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="text-xl font-extrabold text-[#0f172a]">
                Páginas de Serviços Populares no {region.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {localLinks.map((item, idx) => (
                  <Link
                    key={`${item.citySlug}-${item.serviceSlug}-${idx}`}
                    to={`/${item.state.toLowerCase()}/${item.citySlug}/${item.serviceSlug}`}
                    className="p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/60 hover:border-emerald-300 text-xs font-bold text-slate-700 hover:text-[#2B6E4F] flex items-center justify-between transition-all"
                  >
                    <span>
                      {item.service} em {item.city} ({item.state})
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <WhatsAppQuoteBox
              defaultCityLabel={region.featuredCities[0]?.city || region.name}
              heading={`Contratar no ${region.name}`}
              subheading={`Solicite orçamento direto via WhatsApp com profissionais atuando na Região ${region.name}.`}
            />

            {/* Services Links */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                Serviços Disponíveis na Região
              </h3>
              <div className="flex flex-wrap gap-2">
                {SERVICES.slice(0, 12).map((srv) => (
                  <Link
                    key={srv.slug}
                    to={`/servicos/${srv.slug}`}
                    className="text-[11px] font-bold px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 text-slate-700 hover:text-[#2B6E4F] transition-colors"
                  >
                    {srv.icon} {srv.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Other Regions */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                Explorar Outras Regiões do Brasil
              </h3>
              <div className="space-y-2">
                {otherRegions.map((reg) => (
                  <Link
                    key={reg.slug}
                    to={`/regioes/${reg.slug}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-100 text-xs font-bold text-slate-700 hover:text-[#2B6E4F] transition-all"
                  >
                    <span>
                      Região {reg.name} ({reg.states.join(', ')})
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#2B6E4F]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Voltar para a página inicial
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
