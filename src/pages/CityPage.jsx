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
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8 flex-wrap">
          <Link to="/" className="hover:text-[#2B6E4F]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to="/rj" className="hover:text-[#2B6E4F]">
            Municípios do RJ
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to={`/regioes/${region.slug}`} className="hover:text-[#2B6E4F]">
            {region.name}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#2B6E4F] font-bold">{cityInfo.city} (RJ)</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Left Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="bg-emerald-50 text-[#2B6E4F] w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-7 h-7" />
                </span>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2B6E4F] bg-emerald-50 px-3 py-1 rounded-full">
                    {region.name} • Rio de Janeiro (RJ)
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
                    Serviços Residenciais e Condominiais em {cityInfo.city} (RJ)
                  </h1>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                Contrate profissionais verificados em <strong>{cityInfo.city} (RJ)</strong> para limpeza, elétrica,
                hidráulica, pintura, reformas, jardinagem, cuidadores e manutenção de condomínios com orçamento direto via
                WhatsApp e zero comissão da plataforma.
              </p>

              {/* Local KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <BadgeDollarSign className="w-3.5 h-3.5 text-[#2B6E4F]" /> Estimativa Local
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-1">
                    {cityInfo.price}
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#2B6E4F]" /> Retorno Médio
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-1">
                    Até 60 minutos
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2B6E4F]" /> Contratação
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-1">
                    Direta no WhatsApp
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  Cobertura em bairros e condomínios de {cityInfo.city}
                </h2>
                <div className="space-y-2">
                  <p className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-[#2B6E4F] shrink-0 mt-0.5" />
                    Atendimento rápido em residências, apartamentos, sítios, comércios e condomínios de {cityInfo.city}.
                  </p>
                  <p className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-[#2B6E4F] shrink-0 mt-0.5" />
                    Negociação transparente de valores e horários diretamente com o especialista pelo WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            {/* Searchable List of All 28 Services in this Municipality */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-[#0f172a]">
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
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Category quick filters */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'Todos' },
                  { id: 'limpeza', label: 'Limpeza' },
                  { id: 'manutencao', label: 'Manutenção e Reformas' },
                  { id: 'cuidadores', label: 'Cuidadores' },
                  { id: 'jardinagem', label: 'Jardinagem' },
                  { id: 'condominios', label: 'Condomínios' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-[#2B6E4F] text-white'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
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
                      className="p-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/70 hover:border-emerald-300 transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        <span className="text-lg shrink-0">{srv.icon}</span>
                        <div className="truncate">
                          <p className="text-xs font-extrabold text-slate-800 group-hover:text-[#2B6E4F] truncate">
                            {hasCombinedPage ? `${srv.title} em ${cityInfo.city}` : srv.title}
                          </p>
                          <span className="text-[10px] text-slate-400 font-semibold block truncate">
                            {srv.priceRange}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#2B6E4F] shrink-0 ml-2" />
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
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <WhatsAppQuoteBox
              defaultCityLabel={`${cityInfo.city} (RJ)`}
              heading={`Orçamento em ${cityInfo.city} (RJ)`}
              subheading={`Fale pelo WhatsApp com profissionais disponíveis em ${cityInfo.city} e receba retorno rápido sem comissão.`}
            />

            {/* Neighboring Municipalities in the same RJ Region */}
            {neighborCities.length > 0 && (
              <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                  Municípios Próximos ({region.name})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {neighborCities.map((c) => (
                    <Link
                      key={c.citySlug}
                      to={`/rj/${c.citySlug}`}
                      className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 text-slate-700 hover:text-[#2B6E4F] transition-colors"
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
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B6E4F] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Ver todos os 92 municípios do RJ
              </Link>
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
    </div>
  );
}
