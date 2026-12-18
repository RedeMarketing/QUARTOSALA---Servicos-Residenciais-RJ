import React from 'react';
import { ArrowLeft, BadgeDollarSign, ChevronRight } from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { CATEGORIES, SERVICES } from '../data/catalog.js';

export default function ServicesIndexPage() {
  return (
    <div className="pt-[156px] sm:pt-[176px] lg:pt-[184px] pb-20 bg-[#FAF9F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-[#1F5E3B]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#1F5E3B] font-bold">Todos os Serviços</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
            Catálogo Completo de Serviços Residenciais
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl font-medium">
            Cada tipo de serviço possui uma página dedicada com escopo detalhado, faixa de preço e solicitação direta via WhatsApp.
          </p>
        </div>

        <div className="space-y-10">
          {CATEGORIES.map((category) => {
            const categoryServices = SERVICES.filter((s) => s.categoryId === category.id);
            return (
              <section key={category.id} className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
                <div className="border-b border-stone-200/80 pb-4">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] flex items-center gap-2">
                    <span aria-hidden="true">{category.icon}</span> {category.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">{category.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryServices.map((srv) => (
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
                          <span className="text-base shrink-0" aria-hidden="true">{srv.icon}</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{srv.shortDesc}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-stone-200/70 flex items-center justify-between text-xs font-semibold">
                        <span className="text-[#1F5E3B] font-bold flex items-center gap-1">
                          <BadgeDollarSign className="w-3.5 h-3.5" /> {srv.priceRange}
                        </span>
                        <span className="text-[#1F5E3B] flex items-center gap-0.5">
                          Abrir página <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#1F5E3B]">
          <ArrowLeft className="w-3.5 h-3.5" /> Voltar para a página inicial
        </Link>
      </div>
    </div>
  );
}
