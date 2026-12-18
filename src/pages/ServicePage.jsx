import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeDollarSign,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  MapPin,
  Search,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { REGIONS, SERVICES, getAllCitiesFlat, isValidCombinedRoute } from '../data/catalog.js';
import WhatsAppQuoteBox from '../components/WhatsAppQuoteBox.jsx';

export default function ServicePage({ service }) {
  const [citySearch, setCitySearch] = useState('');

  const relatedServices = SERVICES.filter(
    (s) => s.categoryId === service.categoryId && s.slug !== service.slug
  );
  const allCities = getAllCitiesFlat();

  const normalize = (str) =>
    str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const filteredCities = allCities.filter((city) => {
    if (!citySearch.trim()) return true;
    const q = normalize(citySearch.trim());
    return normalize(city.city).includes(q) || normalize(city.regionName).includes(q);
  });

  return (
    <div className="pt-[156px] sm:pt-[176px] lg:pt-[184px] pb-20 bg-[#FAF9F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8 flex-wrap">
          <Link to="/" className="hover:text-[#1F5E3B]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to="/servicos" className="hover:text-[#1F5E3B]">
            Serviços no RJ
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#1F5E3B] font-bold">{service.title}</span>
        </nav>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl bg-[#EFF6F1] w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0" aria-hidden="true">
                  {service.icon}
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
                    {service.categoryName} · Estado do RJ
                  </p>
                  <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mt-1.5 leading-tight">
                    {service.title} no Rio de Janeiro (RJ)
                  </h1>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                {service.fullDesc}
              </p>

              {/* Price & Guarantees Strip with hairline dividers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-stone-200/80">
                <div className="sm:pr-4 sm:border-r border-stone-200/80">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <BadgeDollarSign className="w-3.5 h-3.5 text-[#1F5E3B]" /> Faixa Média no RJ
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    {service.priceRange}
                  </p>
                </div>
                <div className="sm:pr-4 sm:border-r border-stone-200/80">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1F5E3B]" /> Resposta
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    Em até 60 minutos
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1F5E3B]" /> Contratação
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    Direta via WhatsApp
                  </p>
                </div>
              </div>

              {/* Service Highlights */}
              <div className="pt-5 border-t border-stone-200/80 space-y-3">
                <h2 className="font-display text-lg font-extrabold text-[#0F172A]">
                  O que está incluído em {service.title}
                </h2>
                <ul className="space-y-2.5">
                  {service.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#1F5E3B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* FAQ Section */}
            {service.faqs && service.faqs.length > 0 && (
              <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
                <h2 className="font-display text-xl font-extrabold text-[#0F172A] flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#1F5E3B]" /> Perguntas Frequentes sobre {service.title}
                </h2>
                <div className="divide-y divide-stone-200/80">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className="py-4 first:pt-1 last:pb-1">
                      <h3 className="text-sm font-bold text-[#0F172A]">{faq.q}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* All 92 RJ Municipalities offering this service */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#0F172A]">
                    {service.title} nos 92 Municípios do RJ
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Filtre seu município do Rio de Janeiro para ver disponibilidade local e orçamento:
                  </p>
                </div>
                <div className="relative w-full sm:w-60">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar município do RJ..."
                    value={citySearch}
                    onChange={(e) => setCitySearch(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-stone-200 rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-96 overflow-y-auto pr-1">
                {filteredCities.map((city) => {
                  const targetUrl = isValidCombinedRoute(city.citySlug, service.slug)
                    ? `/rj/${city.citySlug}/${service.slug}`
                    : `/rj/${city.citySlug}`;
                  return (
                    <Link
                      key={city.citySlug}
                      to={targetUrl}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 hover:border-[#1F5E3B]/40 transition-all text-xs font-semibold text-slate-700 hover:text-[#1F5E3B]"
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#1F5E3B] shrink-0" />
                        {city.city} (RJ)
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sticky Quote Box */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <WhatsAppQuoteBox
              defaultServiceSlug={service.slug}
              heading={`Orçamento de ${service.title}`}
              subheading={`Receba o contato de especialistas em ${service.title.toLowerCase()} no seu município do RJ direto pelo WhatsApp.`}
            />

            {/* RJ Regions Links Box */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                Regiões do Rio de Janeiro
              </h3>
              <div className="flex flex-wrap gap-2">
                {REGIONS.map((reg) => (
                  <Link
                    key={reg.slug}
                    to={`/regioes/${reg.slug}`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200 text-slate-700 hover:text-[#1F5E3B] transition-colors"
                  >
                    {reg.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-xs space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                  Outros Serviços de {service.categoryName}
                </h3>
                <div className="space-y-2">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={`/servicos/${rel.slug}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 text-xs font-bold text-slate-700 hover:text-[#1F5E3B] transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <span aria-hidden="true">{rel.icon}</span> {rel.title}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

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
