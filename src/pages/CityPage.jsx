import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeDollarSign,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { REGIONS, SERVICES, getRegionBySlug, isValidCombinedRoute } from '../data/catalog.js';
import WhatsAppQuoteBox from '../components/WhatsAppQuoteBox.jsx';

export default function CityPage({ cityInfo }) {
  const [serviceQuery, setServiceQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const region = getRegionBySlug(cityInfo.regionSlug) || REGIONS[0];
  const neighborCities = region.featuredCities.filter((c) => c.citySlug !== cityInfo.citySlug);

  const filteredServices = SERVICES.filter((srv) => {
    const matchesCat = selectedCategory === 'all' || srv.categoryId === selectedCategory;
    if (!matchesCat) return false;
    if (!serviceQuery.trim()) return true;
    const q = serviceQuery.toLowerCase();
    return (
      srv.title.toLowerCase().includes(q) ||
      srv.shortDesc.toLowerCase().includes(q) ||
      srv.categoryName.toLowerCase().includes(q)
    );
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
          <Link to="/rj" className="hover:text-[#1F5E3B]">
            Municípios do RJ
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to={`/regioes/${region.slug}`} className="hover:text-[#1F5E3B]">
            {region.name}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#1F5E3B] font-bold">{cityInfo.city} (RJ)</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Main Left Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
              <div className="flex items-start gap-4">
                <span className="bg-[#EFF6F1] text-[#1F5E3B] w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
                    {region.name} · Rio de Janeiro (RJ)
                  </p>
                  <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mt-1.5 leading-tight">
                    Serviços Residenciais e Condominiais em {cityInfo.city} (RJ)
                  </h1>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                Contrate profissionais verificados em <strong>{cityInfo.city} (RJ)</strong> para limpeza, Airbnb, elétrica,
                hidráulica, pintura, reformas, jardinagem e manutenção de condomínios com orçamento direto via
                WhatsApp e zero comissão da plataforma.
              </p>

              {/* Local KPI Row with hairline dividers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-stone-200/80">
                <div className="sm:pr-4 sm:border-r border-stone-200/80">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <BadgeDollarSign className="w-3.5 h-3.5 text-[#1F5E3B]" /> Estimativa Local
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    {cityInfo.price}
                  </p>
                </div>
                <div className="sm:pr-4 sm:border-r border-stone-200/80">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1F5E3B]" /> Retorno Médio
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    Até 60 minutos
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1F5E3B]" /> Contratação
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    Direta no WhatsApp
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-stone-200/80 space-y-2.5">
                <h2 className="font-display text-lg font-extrabold text-[#0F172A]">
                  Cobertura em bairros e condomínios de {cityInfo.city}
                </h2>
                <div className="space-y-2">
                  <p className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#1F5E3B] shrink-0 mt-0.5" />
                    Atendimento rápido em residências, apartamentos, sítios, comércios e condomínios de {cityInfo.city}.
                  </p>
                  <p className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#1F5E3B] shrink-0 mt-0.5" />
                    Negociação transparente de valores e horários diretamente com o especialista pelo WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            {/* Searchable List of All 28 Services in this Municipality */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#0F172A]">
                    Buscar Serviços em {cityInfo.city} ({filteredServices.length})
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Selecione qualquer especialidade abaixo para ver detalhes do serviço e solicitar orçamento em {cityInfo.city}.
                  </p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={`Buscar serviço em ${cityInfo.city}...`}
                    value={serviceQuery}
                    onChange={(e) => setServiceQuery(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-stone-200 rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Category quick filters */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'Todos' },
                  { id: 'limpeza', label: 'Limpeza' },
                  { id: 'airbnb', label: 'Airbnb' },
                  { id: 'manutencao', label: 'Manutenção e Reformas' },
                  { id: 'jardinagem', label: 'Jardinagem' },
                  { id: 'condominios', label: 'Condomínios' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-[#1F5E3B] text-white'
                        : 'bg-[#FAF9F5] text-slate-600 hover:bg-[#EFF6F1] border border-stone-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {filteredServices.map((srv) => {
                  const hasCombinedPage = isValidCombinedRoute(cityInfo.citySlug, srv.slug);
                  const targetUrl = hasCombinedPage
                    ? `/rj/${cityInfo.citySlug}/${srv.slug}`
                    : `/servicos/${srv.slug}`;
                  return (
                    <Link
                      key={srv.slug}
                      to={targetUrl}
                      className="p-3.5 rounded-2xl bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 hover:border-[#1F5E3B]/40 transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        <span className="text-lg shrink-0" aria-hidden="true">{srv.icon}</span>
                        <div className="truncate">
                          <p className="text-xs font-bold text-[#0F172A] group-hover:text-[#1F5E3B] truncate">
                            {hasCombinedPage ? `${srv.title} em ${cityInfo.city}` : srv.title}
                          </p>
                          <span className="text-[11px] text-slate-500 font-medium block truncate">
                            {srv.priceRange}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#1F5E3B] shrink-0 ml-2" />
                    </Link>
                  );
                })}
              </div>

              {filteredServices.length === 0 && (
                <p className="text-xs text-slate-500 font-semibold text-center py-6">
                  Nenhum serviço encontrado para "{serviceQuery}".
                </p>
              )}
            </div>
          </div>

          {/* Right Sticky Sidebar */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <WhatsAppQuoteBox
              defaultCityLabel={`${cityInfo.city} (RJ)`}
              heading={`Orçamento em ${cityInfo.city} (RJ)`}
              subheading={`Fale pelo WhatsApp com profissionais disponíveis em ${cityInfo.city} e receba retorno rápido sem comissão.`}
            />

            {/* Neighboring Municipalities in the same RJ Region */}
            {neighborCities.length > 0 && (
              <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-xs space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                  Municípios Próximos ({region.name})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {neighborCities.map((c) => (
                    <Link
                      key={c.citySlug}
                      to={`/rj/${c.citySlug}`}
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200 text-slate-700 hover:text-[#1F5E3B] transition-colors"
                    >
                      {c.city}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <Link
                to="/rj"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F5E3B] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Ver todos os 92 municípios do RJ
              </Link>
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
    </div>
  );
}
