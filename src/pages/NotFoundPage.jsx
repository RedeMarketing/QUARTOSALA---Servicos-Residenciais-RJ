import React from 'react';
import { Home, MapPin, Briefcase, MessageCircle, AlertTriangle } from 'lucide-react';
import { Link } from '../utils/navigation.jsx';
import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../data/catalog.js';

export default function NotFoundPage() {
  return (
    <section className="pt-32 pb-24 bg-slate-50 min-h-[75vh] flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm text-center space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 mx-auto">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#2B6E4F] bg-emerald-50 px-3 py-1 rounded-full">
              Erro 404 • Quarto Sala Serviços Residenciais
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight pt-2">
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
              className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-300 transition-all group"
            >
              <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#2B6E4F] shrink-0">
                <Home className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-slate-800 group-hover:text-[#2B6E4F]">
                  Página Inicial
                </p>
                <p className="text-xs text-slate-500">Voltar para a home da Quarto Sala</p>
              </div>
            </Link>

            <Link
              to="/rj"
              className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-300 transition-all group"
            >
              <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#2B6E4F] shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-slate-800 group-hover:text-[#2B6E4F]">
                  92 Municípios do RJ
                </p>
                <p className="text-xs text-slate-500">Buscar atendimento por cidade no Rio de Janeiro</p>
              </div>
            </Link>

            <Link
              to="/servicos"
              className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-300 transition-all group"
            >
              <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#2B6E4F] shrink-0">
                <Briefcase className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-slate-800 group-hover:text-[#2B6E4F]">
                  Catálogo de Serviços
                </p>
                <p className="text-xs text-slate-500">Ver todas as 28 especialidades no RJ</p>
              </div>
            </Link>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20preciso%20de%20ajuda%20para%20encontrar%20um%20servi%C3%A7o%20residencial%20no%20RJ.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-2xl bg-[#2B6E4F] hover:bg-[#20533c] text-white transition-all shadow-sm"
            >
              <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold">Falar no WhatsApp</p>
                <p className="text-xs text-emerald-100">Atendimento RJ: {WHATSAPP_DISPLAY}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
