import React from 'react';
import { ArrowLeft, BadgeDollarSign, ChevronRight } from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { CATEGORIES, SERVICES } from '../data/catalog.js';

export default function ServicesIndexPage() {
  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-[#2B6E4F]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#2B6E4F] font-bold">Todos os Serviços</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0f172a] tracking-tight">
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
              <section key={category.id} className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
                <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] flex items-center gap-2">
                      <span>{category.icon}</span> {category.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">{category.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      to={`/servicos/${srv.slug}`}
                      className="p-5 rounded-2xl bg-slate-50 hover:bg-emerald-50/60 border border-slate-200/70 hover:border-emerald-300 transition-all flex flex-col justify-between group"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl w-9 h-9 rounded-xl bg-white border border-slate-100 flex items-center justify-center">
                            {srv.icon}
                          </span>
                          <h3 className="font-extrabold text-sm text-slate-800 group-hover:text-[#2B6E4F]">
                            {srv.title}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed">{srv.shortDesc}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-bold">
                        <span className="text-emerald-700 flex items-center gap-1">
                          <BadgeDollarSign className="w-3.5 h-3.5" /> {srv.priceRange}
                        </span>
                        <span className="text-[#2B6E4F] flex items-center gap-0.5">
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

        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#2B6E4F]">
          <ArrowLeft className="w-3.5 h-3.5" /> Voltar para a página inicial
        </Link>
      </div>
    </div>
  );
}
