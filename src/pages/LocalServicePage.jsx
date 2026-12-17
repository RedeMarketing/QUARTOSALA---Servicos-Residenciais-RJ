import React from 'react';
import {
  ArrowLeft,
  BadgeDollarSign,
  CheckCircle2,
  ChevronRight,
  Clock,
  HelpCircle,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { SERVICES, isValidCombinedRoute } from '../data/catalog.js';
import WhatsAppQuoteBox from '../components/WhatsAppQuoteBox.jsx';

export default function LocalServicePage({ cityInfo, service }) {
  const otherServicesInCity = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 10);

  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8 flex-wrap">
          <Link to="/" className="hover:text-[#2B6E4F]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to={`/regioes/${cityInfo.regionSlug || 'regiao-metropolitana'}`} className="hover:text-[#2B6E4F]">
            {cityInfo.regionName || 'Rio de Janeiro'}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to={`/rj/${cityInfo.citySlug}`} className="hover:text-[#2B6E4F]">
            {cityInfo.city} (RJ)
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#2B6E4F] font-bold">
            {service.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-3xl bg-emerald-50 w-14 h-14 rounded-2xl flex items-center justify-center">
                  {service.icon}
                </span>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2B6E4F] bg-emerald-50 px-3 py-1 rounded-full inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {cityInfo.city} (RJ) • {cityInfo.regionName}
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
                    {service.title} em {cityInfo.city} (RJ) — Contato Direto
                  </h1>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                Procurando <strong>{service.title}</strong> em{' '}
                <strong>{cityInfo.city} (RJ)</strong>? Pela Quarto Sala Serviços você contrata profissionais verificados
                na sua região com negociação direta pelo WhatsApp, sem intermediários e sem taxas escondidas.
              </p>

              {/* Highlights Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <BadgeDollarSign className="w-3.5 h-3.5 text-[#2B6E4F]" /> Estimativa Local
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-1">
                    {service.priceRange}
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#2B6E4F]" /> Atendimento
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-1">
                    Retorno em até 1h
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2B6E4F]" /> Segurança
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0f172a] mt-1">
                    Cadastro Verificado
                  </p>
                </div>
              </div>

              {/* Checklist */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  Atendimento em {cityInfo.city} para residências e condomínios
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

              {/* FAQ */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h2 className="text-lg font-extrabold text-[#0f172a] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#2B6E4F]" /> Dúvidas Frequentes em {cityInfo.city}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-xs font-extrabold text-slate-800">Como é feito o pagamento?</p>
                    <p className="text-xs text-slate-600 mt-1">
                      Direto com o profissional em {cityInfo.city} via Pix ou cartão, sem comissão da plataforma.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-xs font-extrabold text-slate-800">Atendem bairros e condomínios?</p>
                    <p className="text-xs text-slate-600 mt-1">
                      Sim, cobertura nos bairros centrais, zonas residenciais e condomínios de {cityInfo.city} (RJ).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Other services in this same RJ city */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="text-xl font-extrabold text-[#0f172a]">
                  Outros Serviços em {cityInfo.city} (RJ)
                </h2>
                <Link
                  to={`/rj/${cityInfo.citySlug}`}
                  className="text-xs font-extrabold text-[#2B6E4F] hover:underline"
                >
                  Ver todos os 28 serviços em {cityInfo.city} →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {otherServicesInCity.map((srv) => {
                  const hasCombinedPage = isValidCombinedRoute(cityInfo.citySlug, srv.slug);
                  const targetUrl = hasCombinedPage
                    ? `/rj/${cityInfo.citySlug}/${srv.slug}`
                    : `/servicos/${srv.slug}`;
                  return (
                    <Link
                      key={srv.slug}
                      to={targetUrl}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/70 hover:border-emerald-300 text-xs font-bold text-slate-700 hover:text-[#2B6E4F] flex items-center justify-between transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <span>{srv.icon}</span>
                        {hasCombinedPage ? `${srv.title} em ${cityInfo.city}` : srv.title}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <WhatsAppQuoteBox
              defaultServiceSlug={service.slug}
              defaultCityLabel={`${cityInfo.city} (RJ)`}
              heading={`Orçamento em ${cityInfo.city}`}
              subheading={`Solicite ${service.title.toLowerCase()} em ${cityInfo.city} (RJ) direto via WhatsApp.`}
            />

            <Link
              to={`/rj/${cityInfo.citySlug}`}
              className="block p-5 rounded-3xl bg-white border border-slate-100 shadow-sm hover:border-emerald-300 transition-all"
            >
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2B6E4F]">
                Página do Município
              </span>
              <p className="text-sm font-extrabold text-slate-800 mt-1 flex items-center justify-between">
                <span>📍 Todos os serviços em {cityInfo.city} (RJ)</span>
                <ChevronRight className="w-4 h-4 text-[#2B6E4F]" />
              </p>
            </Link>

            <Link
              to={`/servicos/${service.slug}`}
              className="block p-5 rounded-3xl bg-white border border-slate-100 shadow-sm hover:border-emerald-300 transition-all"
            >
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2B6E4F]">
                Ver Página Completa do Serviço
              </span>
              <p className="text-sm font-extrabold text-slate-800 mt-1 flex items-center justify-between">
                <span>
                  {service.icon} Tudo sobre {service.title}
                </span>
                <ChevronRight className="w-4 h-4 text-[#2B6E4F]" />
              </p>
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
  );
}
