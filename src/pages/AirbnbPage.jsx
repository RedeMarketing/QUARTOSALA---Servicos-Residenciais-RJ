import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeDollarSign,
  CheckCircle2,
  ChevronRight,
  Clock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import AirbnbIcon from '../components/AirbnbIcon.jsx';
import WhatsAppQuoteBox from '../components/WhatsAppQuoteBox.jsx';
import { Link } from '../utils/navigation.jsx';
import { SERVICES, REGIONS, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../data/catalog.js';

export default function AirbnbPage() {
  const airbnbServices = SERVICES.filter((s) => s.categoryId === 'airbnb');
  const featuredCities = REGIONS.flatMap((r) => r.featuredCities).slice(0, 12);

  return (
    <div className="pt-[156px] sm:pt-[176px] lg:pt-[184px] pb-20 bg-[#FAF9F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="hover:text-[#1F5E3B]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#1F5E3B] font-bold">Serviços para Airbnb</span>
        </nav>

        {/* Hero Banner */}
        <div className="bg-white border border-stone-200/80 rounded-3xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF385C]/10 border border-[#FF385C]/25 text-[#D70466] text-xs font-extrabold uppercase tracking-wider w-max">
              <AirbnbIcon className="w-4 h-4 text-[#FF385C]" />
              Especialistas em Airbnb no RJ
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Serviços de Limpeza, Enxoval e Manutenção para Airbnb no RJ
            </h1>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
              Prepare seu imóvel de temporada entre hóspedes com padrão hotelaria, pontualidade rigorosa no check-out e
              check-in, vistoria fotográfica e manutenção expressa. Contratação direta pelo WhatsApp, sem comissão, nos
              92 municípios fluminenses.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20preciso%20de%20servi%C3%A7os%20de%20limpeza%20ou%20turnover%20para%20Airbnb%20no%20RJ.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1F5E3B] hover:bg-[#17492E] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Falar no WhatsApp ({WHATSAPP_DISPLAY})
              </a>
              <Link
                to="/rj"
                className="inline-flex items-center gap-2 bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200 text-[#0F172A] text-xs font-bold uppercase tracking-wider px-5 py-3.5 rounded-xl transition-colors"
              >
                Ver 92 cidades do RJ <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-stone-200">
            <img
              src="/images/limpeza-airbnb-turnover-rio-de-janeiro-quarto-sala.webp"
              alt="Apartamento de temporada preparado para check-in de hóspedes Airbnb no Rio de Janeiro"
              width={1000}
              height={750}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Main Content + Quote Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            {/* Services Grid */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
                  Operação Completa para Anfitriões
                </p>
                <h2 className="font-display text-2xl font-extrabold text-[#0F172A] mt-1">
                  Especialidades Exclusivas para Airbnb ({airbnbServices.length})
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {airbnbServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    to={`/servicos/${srv.slug}`}
                    className="p-5 rounded-2xl bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 hover:border-[#1F5E3B]/40 transition-all flex flex-col justify-between group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#1F5E3B]">
                          {srv.title}
                        </h3>
                        <span className="text-lg shrink-0" aria-hidden="true">{srv.icon}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{srv.shortDesc}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-stone-200/70 flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#1F5E3B] font-bold flex items-center gap-1">
                        <BadgeDollarSign className="w-3.5 h-3.5" /> {srv.priceRange}
                      </span>
                      <span className="text-slate-500 group-hover:text-[#1F5E3B] inline-flex items-center gap-0.5">
                        Abrir <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Guarantees */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <h2 className="font-display text-xl font-extrabold text-[#0F172A]">
                Por que anfitriões do RJ escolhem a Quarto Sala
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-stone-200/80">
                <div className="sm:pr-4 sm:border-r border-stone-200/80">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1F5E3B]" /> Pontualidade
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    Giro rápido entre reservas
                  </p>
                </div>
                <div className="sm:pr-4 sm:border-r border-stone-200/80">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1F5E3B]" /> Transparência
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    Vistoria enviada em fotos
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1F5E3B]" /> Economia
                  </p>
                  <p className="text-sm font-extrabold text-[#0F172A] mt-1">
                    Zero comissão da plataforma
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 font-medium pt-2">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1F5E3B] shrink-0 mt-0.5" />
                  <span>Cobertura em destinos de alta temporada como Rio de Janeiro, Búzios, Cabo Frio, Arraial do Cabo, Maricá, Angra dos Reis, Paraty, Petrópolis e todos os 92 municípios fluminenses.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1F5E3B] shrink-0 mt-0.5" />
                  <span>Negociação direta do valor da limpeza e frequência com o profissional pelo WhatsApp.</span>
                </li>
              </ul>
            </div>

            {/* Quick Cities */}
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="font-display text-lg font-extrabold text-[#0F172A]">
                Atendimento em todo o Estado do Rio de Janeiro
              </h2>
              <div className="flex flex-wrap gap-2">
                {featuredCities.map((city) => (
                  <Link
                    key={city.citySlug}
                    to={`/rj/${city.citySlug}`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200 text-slate-700 hover:text-[#1F5E3B] transition-colors"
                  >
                    {city.city} (RJ)
                  </Link>
                ))}
                <Link
                  to="/rj"
                  className="text-xs font-bold px-3 py-1.5 rounded-lg bg-[#EFF6F1] text-[#1F5E3B] hover:underline"
                >
                  Ver todos os 92 municípios →
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <WhatsAppQuoteBox
              defaultServiceSlug="limpeza-airbnb"
              heading="Orçamento para Airbnb no RJ"
              subheading="Fale diretamente via WhatsApp com profissionais para limpeza turnover, troca de enxoval, vistoria e reparos rápidos."
            />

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
