import React, { useState } from 'react';
import { HeartHandshake, ArrowRight, BadgeDollarSign } from 'lucide-react';
import { CATEGORIES, SERVICES } from '../data/catalog.js';
import { Link } from '../utils/navigation.jsx';

export const CATEGORIES_DATA = CATEGORIES.map((cat) => ({
  ...cat,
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
    <section id="categorias" className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2B6E4F] bg-emerald-50 px-3 py-1 rounded-full">
            Especialistas de Alta Performance
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] tracking-tight mt-4">
            Categorias de Serviços Residenciais &amp; Condominiais
          </h2>
          <p className="text-slate-500 font-medium text-sm sm:text-base mt-2">
            Cada tipo de serviço possui uma página dedicada com detalhes completos, preços de mercado e contratação direta pelo WhatsApp.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-10 [-ms-overflow-style:none] [scrollbar-width:none]">
          {CATEGORIES_DATA.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryId(cat.id)}
                className={`px-5 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider shrink-0 transition-all cursor-pointer outline-none border flex items-center ${
                  isActive
                    ? 'bg-[#2B6E4F] text-white shadow-md border-[#2B6E4F]'
                    : 'bg-slate-50 hover:bg-slate-100 text-[#0f172a] border-slate-200'
                }`}
              >
                <span className="mr-2 text-sm">{cat.icon}</span>
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Active Category Display Container */}
        <div className="bg-gradient-to-br from-[#f8fafc] to-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Left Detail Column */}
            <div className="w-full lg:w-1/3 space-y-5">
              <div className="text-5xl">{activeCategory.icon}</div>
              <h3 className="text-2xl font-extrabold text-[#0f172a]">
                {activeCategory.icon} {activeCategory.name}
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-semibold">
                {activeCategory.description}
              </p>

              {/* Compromisso Quarto & Sala Card */}
              <div className="space-y-3 bg-white p-5 rounded-2xl border border-slate-200/55 shadow-xs">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4 text-[#2B6E4F]" /> Compromisso Quarto &amp; Sala
                </h4>
                <ul className="text-slate-500 text-[11px] font-bold space-y-2">
                  <li className="flex items-center gap-1.5">
                    <span className="text-[#2B6E4F] font-bold">✓</span> Tabela padronizada de preços
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="text-[#2B6E4F] font-bold">✓</span> Atendimento em no máximo 1 hora
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="text-[#2B6E4F] font-bold">✓</span> Contato direto via WhatsApp
                  </li>
                </ul>
              </div>

              {/* Request quote CTA button */}
              <Link
                to="/servicos"
                className="inline-flex items-center justify-center gap-2 w-full text-center bg-[#2B6E4F] hover:bg-[#20533c] text-white font-extrabold text-xs uppercase tracking-wider py-4 rounded-xl shadow-md transition-all cursor-pointer"
              >
                📋 Ver Todos os Serviços <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right Subcategories Grid */}
            <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeCategory.items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-5 border border-slate-100 rounded-2xl flex flex-col justify-between hover:shadow-md hover:border-emerald-200 transition-all group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl inline-flex items-center justify-center w-8 h-8 bg-slate-50 rounded-lg group-hover:bg-emerald-50 transition-colors">
                        {item.icon}
                      </span>
                      <h4 className="font-bold text-slate-800 text-sm sm:text-base tracking-tight">
                        <Link
                          to={`/servicos/${item.id}`}
                          onClick={() => handleServiceClick(item.id)}
                          className="hover:text-[#2B6E4F] transition-colors"
                        >
                          {item.title}
                        </Link>
                      </h4>
                    </div>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-50 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-slate-400 flex items-center gap-1">
                        <BadgeDollarSign className="w-3.5 h-3.5" /> Preço Médio:
                      </span>
                      <span className="text-emerald-700 font-semibold">{item.price}</span>
                    </div>
                    <Link
                      to={`/servicos/${item.id}`}
                      onClick={() => handleServiceClick(item.id)}
                      className="text-left text-[#2B6E4F] hover:text-[#20533c] text-[10px] sm:text-xs font-bold uppercase tracking-wider flex items-center gap-1 mt-2 hover:translate-x-1 transition-transform cursor-pointer"
                    >
                      Acessar página do serviço →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Always-rendered crawlable directory of ALL service pages for search engines */}
        <div className="mt-10 pt-8 border-t border-slate-100">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3">
            Acesso Direto a Todas as Páginas de Serviços:
          </p>
          <div className="flex flex-wrap gap-2">
            {SERVICES.map((srv) => (
              <Link
                key={srv.slug}
                to={`/servicos/${srv.slug}`}
                className="text-xs font-semibold text-slate-600 hover:text-[#2B6E4F] hover:border-emerald-300 bg-slate-50 hover:bg-emerald-50/60 px-3 py-1.5 rounded-xl border border-slate-200/70 transition-colors"
              >
                {srv.icon} {srv.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
