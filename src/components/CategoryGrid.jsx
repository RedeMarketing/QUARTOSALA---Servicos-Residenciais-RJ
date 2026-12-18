import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CATEGORIES, SERVICES } from '../data/catalog.js';
import { Link } from '../utils/navigation.jsx';

const CATEGORY_PHOTOS = {
  limpeza: {
    src: '/images/limpeza-conservacao-residencial-rio-de-janeiro-quarto-sala.webp',
    alt: 'Profissional realizando limpeza e conservação residencial no Rio de Janeiro',
    shortTitle: 'Limpeza',
  },
  cuidadores: {
    src: '/images/cuidadores-idosos-saude-domiciliar-rio-de-janeiro-quarto-sala.webp',
    alt: 'Cuidadora de idosos oferecendo assistência domiciliar acolhedora no Rio de Janeiro',
    shortTitle: 'Cuidadores',
  },
  jardinagem: {
    src: '/images/jardinagem-paisagismo-residencial-rio-de-janeiro-quarto-sala.webp',
    alt: 'Jardineiro cuidando de paisagismo residencial tropical no Rio de Janeiro',
    shortTitle: 'Jardinagem',
  },
  manutencao: {
    src: '/images/manutencao-reformas-eletrica-pintura-rj-quarto-sala.webp',
    alt: 'Profissional de reformas, elétrica e acabamento residencial no Rio de Janeiro',
    shortTitle: 'Reformas e Elétrica',
  },
  condominios: {
    src: '/images/servicos-condominios-zeladoria-rio-de-janeiro-quarto-sala.webp',
    alt: 'Hall de condomínio residencial limpo e conservado no Rio de Janeiro',
    shortTitle: 'Condomínios',
  },
};

export const CATEGORIES_DATA = CATEGORIES.map((cat) => ({
  ...cat,
  photo: CATEGORY_PHOTOS[cat.id] || CATEGORY_PHOTOS.limpeza,
  items: SERVICES.filter((s) => s.categoryId === cat.id).map((s) => ({
    id: s.slug,
    title: s.title,
    desc: s.shortDesc,
    price: s.priceRange,
    icon: s.icon,
  })),
}));

export default function CategoryGrid({ onSelectService }) {
  const [activeCategoryId, setActiveCategoryId] = useState('limpeza');

  const activeCategory = CATEGORIES_DATA.find((c) => c.id === activeCategoryId) || CATEGORIES_DATA[0];

  const handleServiceClick = (serviceId) => {
    if (onSelectService) {
      onSelectService(serviceId);
    }
  };

  return (
    <section id="categorias" className="py-16 sm:py-24 bg-[#FAF9F5] border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1F5E3B]">
            Especialistas no RJ · Contratação Direta
          </p>
          <h2 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight mt-2.5 leading-tight">
            Categorias de Serviços Residenciais &amp; Condominiais
          </h2>
          <p className="text-slate-600 font-medium text-sm sm:text-base mt-3">
            Contrate diretamente quem resolve, direto no WhatsApp
          </p>
        </div>

        {/* Horizontal 5-Card Photographic Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 mb-12">
          {CATEGORIES_DATA.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className="group text-left focus:outline-none cursor-pointer"
              >
                <div
                  className={`aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-200 transition-all duration-200 ${
                    isActive
                      ? 'ring-2 ring-[#1F5E3B] ring-offset-2 ring-offset-[#FAF9F5] shadow-md'
                      : 'shadow-xs group-hover:shadow-md'
                  }`}
                >
                  <img
                    src={cat.photo.src}
                    alt={cat.photo.alt}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 px-0.5">
                  <span
                    className={`font-display text-sm sm:text-base font-bold tracking-tight transition-colors ${
                      isActive ? 'text-[#1F5E3B]' : 'text-[#0F172A] group-hover:text-[#1F5E3B]'
                    }`}
                  >
                    {cat.photo.shortTitle}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {cat.items.length} serv.
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Category Services Showcase */}
        <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-10 shadow-xs">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
            {/* Left Category Summary */}
            <div className="w-full lg:w-1/3 space-y-5 lg:pr-6 lg:border-r border-stone-200/80">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
                  Categoria Selecionada
                </p>
                <h3 className="font-display text-2xl font-extrabold text-[#0F172A] mt-1">
                  {activeCategory.name}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-2">
                  {activeCategory.description}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-200/80 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  Compromisso Quarto Sala
                </p>
                <ul className="text-slate-600 text-xs font-medium space-y-2">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#1F5E3B] shrink-0" />
                    Faixa média de mercado transparente
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#1F5E3B] shrink-0" />
                    Retorno médio em até 1 hora
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#1F5E3B] shrink-0" />
                    Negociação direta pelo WhatsApp
                  </li>
                </ul>
              </div>

              <Link
                to="/servicos"
                className="inline-flex items-center justify-center gap-2 w-full bg-[#1F5E3B] hover:bg-[#17492E] text-white font-bold text-xs uppercase tracking-wider py-3.5 px-5 rounded-xl transition-colors"
              >
                Ver Todos os Serviços <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right Services List (clean flat cards with hairline border, no nested boxes) */}
            <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeCategory.items.map((item) => (
                <Link
                  key={item.id}
                  to={`/servicos/${item.id}`}
                  onClick={() => handleServiceClick(item.id)}
                  className="p-5 rounded-2xl border border-stone-200/80 hover:border-[#1F5E3B]/50 hover:bg-[#FAF9F5] transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display font-bold text-[#0F172A] group-hover:text-[#1F5E3B] text-base tracking-tight transition-colors">
                        {item.title}
                      </h4>
                      <span className="text-base shrink-0" aria-hidden="true">{item.icon}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-200/70 flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#1F5E3B] font-bold">{item.price}</span>
                    <span className="text-slate-500 group-hover:text-[#1F5E3B] transition-colors inline-flex items-center gap-1">
                      Ver serviço <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Always-rendered crawlable directory of ALL 28 service pages */}
        <div className="mt-10 pt-8 border-t border-stone-200/80">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 mb-3">
            Acesso direto a todas as 28 especialidades no RJ
          </p>
          <div className="flex flex-wrap gap-2">
            {SERVICES.map((srv) => (
              <Link
                key={srv.slug}
                to={`/servicos/${srv.slug}`}
                className="text-xs font-semibold text-slate-700 hover:text-[#1F5E3B] bg-white hover:bg-[#EFF6F1] px-3 py-1.5 rounded-lg border border-stone-200/80 hover:border-[#1F5E3B]/40 transition-colors"
              >
                {srv.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
