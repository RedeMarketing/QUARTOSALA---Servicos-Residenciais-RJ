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
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8 flex-wrap">
          <Link to="/" className="hover:text-[#2B6E4F]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to="/servicos" className="hover:text-[#2B6E4F]">
            Serviços no RJ
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#2B6E4F] font-bold">{service.title}</span>
        </nav>

        {/* Hero / Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-3xl bg-emerald-50 w-14 h-14 rounded-2xl flex items-center justify-center">
                  {service.icon}
                </span>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2B6E4F] bg-emerald-50 px-3 py-1 rounded-full">
                    {service.categoryName} • Estado do RJ
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
                    {service.title} no Rio de Janeiro (RJ)
                  </h1>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                {service.fullDesc}
              </p>

              {/* Price & Guarantees Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <BadgeDollarSign className="w-3.5 h-3.5 text-[#2B6E4F]" /> Faixa Média no RJ
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-1">
                    {service.priceRange}
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#2B6E4F]" /> Resposta
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-1">
                    Em até 60 minutos
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2B6E4F]" /> Contratação
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-1">
                    Direta via WhatsApp
                  </p>
                </div>
              </div>

              {/* Service Highlights */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  O que está incluído em {service.title}
                </h2>
                <ul className="space-y-2.5">
                  {service.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-[#2B6E4F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* FAQ Section */}
            {service.faqs && service.faqs.length > 0 && (
              <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
                <h2 className="text-xl font-extrabold text-[#0f172a] flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#2B6E4F]" /> Perguntas Frequentes sobre {service.title}
                </h2>
                <div className="space-y-3">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                      <h3 className="text-xs sm:text-sm font-extrabold text-slate-800">{faq.q}</h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* All 92 RJ Municipalities offering this service */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-[#0f172a]">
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
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] focus:bg-white transition-colors"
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
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/70 hover:border-emerald-300 transition-all text-xs font-bold text-slate-700 hover:text-[#2B6E4F]"
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#2B6E4F] shrink-0" />
                        {city.city} (RJ)
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sticky Quote Box */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <WhatsAppQuoteBox
              defaultServiceSlug={service.slug}
              heading={`Orçamento de ${service.title}`}
              subheading={`Receba o contato de especialistas em ${service.title.toLowerCase()} no seu município do RJ direto pelo WhatsApp.`}
            />

            {/* RJ Regions Links Box */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                Regiões do Rio de Janeiro
              </h3>
              <div className="flex flex-wrap gap-2">
                {REGIONS.map((reg) => (
                  <Link
                    key={reg.slug}
                    to={`/regioes/${reg.slug}`}
                    className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 text-slate-700 hover:text-[#2B6E4F] transition-colors"
                  >
                    {reg.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                  Outros Serviços de {service.categoryName}
                </h3>
                <div className="space-y-2">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={`/servicos/${rel.slug}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-100 text-xs font-bold text-slate-700 hover:text-[#2B6E4F] transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <span>{rel.icon}</span> {rel.title}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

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
