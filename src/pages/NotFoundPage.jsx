import React from 'react';
import { Home, MapPin, Briefcase, MessageCircle, AlertTriangle } from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { SERVICES, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../data/catalog.js';

export default function NotFoundPage() {
  return (
    <section className="pt-[160px] sm:pt-[180px] lg:pt-[188px] pb-24 bg-[#FAF9F5] min-h-[75vh] flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-white border border-stone-200/80 rounded-3xl p-8 sm:p-12 shadow-xs text-center space-y-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-50 text-amber-700 mx-auto">
            <AlertTriangle className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
              Erro 404 · Quarto Sala Serviços Residenciais
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight pt-1">
              Página não encontrada
            </h1>
            <p className="text-sm sm:text-base text-slate-600 font-medium max-w-xl mx-auto leading-relaxed">
              O endereço acessado não existe ou não está disponível no portal Quarto Sala para o Estado do Rio de Janeiro.
              Escolha uma das opções abaixo para continuar navegando.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left">
            <Link
              to="/"
              className="flex items-center gap-3 p-4 rounded-2xl bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 hover:border-[#1F5E3B]/40 transition-all group"
            >
              <span className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-[#1F5E3B] shrink-0">
                <Home className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0F172A] group-hover:text-[#1F5E3B]">
                  Página Inicial
                </p>
                <p className="text-xs text-slate-500">Voltar para a home da Quarto Sala</p>
              </div>
            </Link>

            <Link
              to="/rj"
              className="flex items-center gap-3 p-4 rounded-2xl bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 hover:border-[#1F5E3B]/40 transition-all group"
            >
              <span className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-[#1F5E3B] shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0F172A] group-hover:text-[#1F5E3B]">
                  92 Municípios do RJ
                </p>
                <p className="text-xs text-slate-500">Buscar atendimento por cidade no Rio de Janeiro</p>
              </div>
            </Link>

            <Link
              to="/servicos"
              className="flex items-center gap-3 p-4 rounded-2xl bg-[#FAF9F5] hover:bg-[#EFF6F1] border border-stone-200/80 hover:border-[#1F5E3B]/40 transition-all group"
            >
              <span className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-[#1F5E3B] shrink-0">
                <Briefcase className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0F172A] group-hover:text-[#1F5E3B]">
                  Catálogo de Serviços
                </p>
                <p className="text-xs text-slate-500">Ver todas as {SERVICES.length} especialidades no RJ</p>
              </div>
            </Link>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20preciso%20de%20ajuda%20para%20encontrar%20um%20servi%C3%A7o%20residencial%20no%20RJ.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-2xl bg-[#1F5E3B] hover:bg-[#17492E] text-white transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-bold">Falar no WhatsApp</p>
                <p className="text-xs text-emerald-100">Atendimento RJ: {WHATSAPP_DISPLAY}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
