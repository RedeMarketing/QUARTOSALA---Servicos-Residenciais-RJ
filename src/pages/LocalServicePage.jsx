import React from 'react';
import {
  ArrowLeft,
  BadgeDollarSign,
  CheckCircle2,
  ChevronRight,
  Clock,
  HelpCircle,
  ShieldCheck,
} from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { SERVICES, isValidCombinedRoute } from '../data/catalog.js';
import WhatsAppQuoteBox from '../components/WhatsAppQuoteBox.jsx';

export default function LocalServicePage({ cityInfo, service }) {
  const otherServicesInCity = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 10);

  return (
    <div className="pt-[156px] sm:pt-[176px] lg:pt-[184px] pb-20 bg-[#FAF9F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8 flex-wrap">
          <Link to="/" className="hover:text-[#1F5E3B]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to={`/regioes/${cityInfo.regionSlug || 'regiao-metropolitana'}`} className="hover:text-[#1F5E3B]">
            {cityInfo.regionName || 'Rio de Janeiro'}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link to={`/rj/${cityInfo.citySlug}`} className="hover:text-[#1F5E3B]">
            {cityInfo.city} (RJ)
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#1F5E3B] font-bold">
            {service.title}
          </span>
        </nav>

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
                    {cityInfo.city} (RJ) · {cityInfo.regionName}
                  </p>
                  <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mt-1.5 leading-tight">
                    {service.title} em {cityInfo.city} (RJ) — Contato Direto
                  </h1>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                Procurando <strong>{service.title}</strong> em{' '}
                <strong>{cityInfo.city} (RJ)</strong>? Pela Quarto Sala Serviços você contrata profissionais verificados
                na sua região com negociação direta pelo WhatsApp, sem intermediários e sem taxas escondidas.
              </p>

              {/* Highlights Row with hairline dividers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-stone-200/80">
                <div className="sm:pr-4 sm:border-r border-stone-200/80">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <BadgeDollarSign className="w-3.5 h-3.5 text-[#1F5E3B]" /> Estimativa Local
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    {service.priceRange}
                  </p>
                </div>
                <div className="sm:pr-4 sm:border-r border-stone-200/80">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1F5E3B]" /> Atendimento
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    Retorno em até 1h
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1F5E3B]" /> Segurança
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    Cadastro Verificado
                  </p>
                </div>
              </div>

              {/* Checklist */}
              <div className="pt-5 border-t border-stone-200/80 space-y-3">
                <h2 className="font-display text-lg font-extrabold text-[#0F172A]">
                  Atendimento em {cityInfo.city} para residências e condomínios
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

              {/* FAQ */}
              <div className="pt-5 border-t border-stone-200/80 space-y-3">
                <h2 className="font-display text-lg font-extrabold text-[#0F172A] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#1F5E3B]" /> Dúvidas Frequentes em {cityInfo.city}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-stone-200/70">
                    <p className="text-xs sm:text-sm font-bold text-[#0F172A]">Como é feito o pagamento?</p>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Direto com o profissional em {cityInfo.city} via Pix ou cartão, sem comissão da plataforma.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-stone-200/70">
                    <p className="text-xs sm:text-sm font-bold text-[#0F172A]">Atendem bairros e condomínios?</p>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Sim, cobertura nos bairros centrais, zonas residenciais e condomínios de {cityInfo.city} (RJ).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Other services in this same RJ city */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="font-display text-xl font-extrabold text-[#0F172A]">
                  Outros Serviços em {cityInfo.city} (RJ)
                </h2>
                <Link
                  to={`/rj/${cityInfo.citySlug}`}
                  className="text-xs font-bold text-[#1F5E3B] hover:underline"
                >
                  Ver todos os {SERVICES.length} serviços em {cityInfo.city} →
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
                      className="p-3 rounded-xl bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 hover:border-[#1F5E3B]/40 text-xs font-bold text-slate-700 hover:text-[#1F5E3B] flex items-center justify-between transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <span aria-hidden="true">{srv.icon}</span>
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
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <WhatsAppQuoteBox
              defaultServiceSlug={service.slug}
              defaultCityLabel={`${cityInfo.city} (RJ)`}
              heading={`Orçamento em ${cityInfo.city}`}
              subheading={`Solicite ${service.title.toLowerCase()} em ${cityInfo.city} (RJ) direto via WhatsApp.`}
            />

            <Link
              to={`/rj/${cityInfo.citySlug}`}
              className="block p-5 rounded-3xl bg-white border border-stone-200/80 shadow-xs hover:border-[#1F5E3B]/50 transition-all"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
                Página do Município
              </span>
              <p className="text-sm font-bold text-[#0F172A] mt-1 flex items-center justify-between">
                <span>Todos os serviços em {cityInfo.city} (RJ)</span>
                <ChevronRight className="w-4 h-4 text-[#1F5E3B]" />
              </p>
            </Link>

            <Link
              to={`/servicos/${service.slug}`}
              className="block p-5 rounded-3xl bg-white border border-stone-200/80 shadow-xs hover:border-[#1F5E3B]/50 transition-all"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
                Ver Página Completa do Serviço
              </span>
              <p className="text-sm font-bold text-[#0F172A] mt-1 flex items-center justify-between">
                <span>
                  {service.icon} Tudo sobre {service.title}
                </span>
                <ChevronRight className="w-4 h-4 text-[#1F5E3B]" />
              </p>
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
  );
}
