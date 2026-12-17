import React from 'react';
import { Home, Info, Shield, FileText } from 'lucide-react';
import { Link } from '../utils/navigation.jsx';

export default function Footer() {
  return (
    <footer className="bg-[#0b1329] text-white pt-20 pb-10 px-6 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 text-left">
        {/* Col 1: Brand & Status */}
        <div className="md:col-span-4 space-y-5">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center w-9 h-9">
              <svg
                className="w-full h-full drop-shadow-sm"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="birdgrad-left-high-footer" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2B6E4F" />
                    <stop offset="100%" stopColor="#3ca884" />
                  </linearGradient>
                  <linearGradient id="birdgrad-right-high-footer" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3c96a7" />
                    <stop offset="100%" stopColor="#1a73e8" />
                  </linearGradient>
                  <linearGradient id="birdgrad-left-low-footer" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#ff5a36" />
                  </linearGradient>
                  <linearGradient id="birdgrad-right-low-footer" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
                <path
                  d="M48 40 C34 26, 16 28, 12 40 C8 50, 18 64, 34 60 C40 58.5, 45 52, 48 40 Z"
                  fill="url(#birdgrad-left-high-footer)"
                />
                <path
                  d="M52 40 C66 26, 84 28, 88 40 C92 50, 82 64, 66 60 C60 58.5, 55 52, 52 40 Z"
                  fill="url(#birdgrad-right-high-footer)"
                />
                <path
                  d="M47 50 C38 58, 25 68, 28 80 C30 88, 42 85, 48 74 C50 70, 49 58, 47 50 Z"
                  fill="url(#birdgrad-left-low-footer)"
                />
                <path
                  d="M53 50 C62 58, 75 68, 72 80 C70 88, 58 85, 52 74 C50 70, 51 58, 53 50 Z"
                  fill="url(#birdgrad-right-low-footer)"
                />
                <path
                  d="M50 20 C46 20, 43 28, 46 36 C48 42, 52 42, 54 36 C57 28, 54 20, 50 20 Z"
                  fill="#3c96a7"
                />
              </svg>
            </div>
            <div className="flex flex-col select-none">
              <span className="font-extrabold text-white text-lg tracking-tight leading-none">
                QUARTO <span className="text-emerald-400">SALA</span>
              </span>
              <span className="text-[10px] font-semibold text-slate-400 tracking-widest uppercase leading-none mt-1">
                Serviços Residenciais
              </span>
            </div>
          </Link>

          <p className="text-slate-400 text-xs sm:text-sm max-w-xs leading-relaxed font-semibold">
            Plataforma confiável para serviços residenciais e condominiais. Conectamos você diretamente a profissionais
            qualificados em todas as regiões brasileiras com rapidez e transparência.
          </p>

          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-2.5 rounded-xl w-max">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold">
              Status do Sistema: ONLINE | Atendimento Ativo
            </span>
          </div>
        </div>

        {/* Col 2: Serviços Chave */}
        <div className="md:col-span-3 space-y-4">
          <p className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-wider">
            Serviços Chave
          </p>
          <ul className="space-y-2.5 text-slate-400 text-xs font-semibold">
            <li>
              <Link to="/servicos/faxineira" className="hover:text-white transition-colors">
                🧹 Faxineira Residencial
              </Link>
            </li>
            <li>
              <Link to="/servicos/cuidador-idosos" className="hover:text-white transition-colors">
                👵 Cuidador de Idosos
              </Link>
            </li>
            <li>
              <Link to="/servicos/jardinagem" className="hover:text-white transition-colors">
                🌿 Jardinagem e Paisagismo
              </Link>
            </li>
            <li>
              <Link to="/servicos/eletricista" className="hover:text-white transition-colors">
                ⚡ Eletricista e Reformas
              </Link>
            </li>
            <li>
              <Link to="/servicos/limpeza-condominio" className="hover:text-white transition-colors">
                🏢 Serviços para Condomínios
              </Link>
            </li>
            <li>
              <Link to="/servicos" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                Ver todos os serviços →
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Regiões Ativas */}
        <div className="md:col-span-2 space-y-4">
          <p className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-wider">
            Regiões Ativas
          </p>
          <ul className="space-y-2.5 text-slate-400 text-xs font-semibold">
            <li>
              <Link
                to="/regioes/sudeste"
                className="hover:text-white transition-colors flex items-center justify-between"
              >
                <span>Sudeste</span>
                <span className="text-[10px] bg-slate-800 text-slate-300 py-0.5 px-1.5 rounded">SP, RJ, MG, ES</span>
              </Link>
            </li>
            <li>
              <Link
                to="/regioes/sul"
                className="hover:text-white transition-colors flex items-center justify-between"
              >
                <span>Sul</span>
                <span className="text-[10px] bg-slate-800 text-slate-300 py-0.5 px-1.5 rounded">PR, RS, SC</span>
              </Link>
            </li>
            <li>
              <Link
                to="/regioes/centro-oeste"
                className="hover:text-white transition-colors flex items-center justify-between"
              >
                <span>Centro-Oeste</span>
                <span className="text-[10px] bg-slate-800 text-slate-300 py-0.5 px-1.5 rounded">DF, GO, MT, MS</span>
              </Link>
            </li>
            <li>
              <Link
                to="/regioes/nordeste"
                className="hover:text-white transition-colors flex items-center justify-between"
              >
                <span>Nordeste</span>
                <span className="text-[10px] bg-slate-800 text-slate-300 py-0.5 px-1.5 rounded">9 Estados</span>
              </Link>
            </li>
            <li>
              <Link
                to="/regioes/norte"
                className="hover:text-white transition-colors flex items-center justify-between"
              >
                <span>Norte</span>
                <span className="text-[10px] bg-slate-800 text-slate-300 py-0.5 px-1.5 rounded">7 Estados</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Institucional & LGPD */}
        <div className="md:col-span-3 space-y-4">
          <p className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-wider">
            Institucional &amp; LGPD
          </p>
          <ul className="space-y-2.5 text-slate-400 text-xs font-semibold">
            <li>
              <Link to="/" className="flex items-center gap-2 hover:text-white transition-colors">
                <Home className="w-4 h-4 text-emerald-400" /> Home Inicial
              </Link>
            </li>
            <li>
              <Link to="/servicos" className="flex items-center gap-2 hover:text-white transition-colors">
                <Info className="w-4 h-4 text-emerald-400" /> Catálogo de Serviços
              </Link>
            </li>
            <li>
              <Link to="/regioes" className="flex items-center gap-2 hover:text-white transition-colors">
                <Shield className="w-4 h-4 text-emerald-400" /> Mapa de Regiões
              </Link>
            </li>
            <li>
              <Link to="/#cadastro-cliente" className="flex items-center gap-2 hover:text-white transition-colors">
                <FileText className="w-4 h-4 text-emerald-400" /> Solicitar Orçamento
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer bottom line */}
      <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-slate-800 text-center text-slate-500 text-xs font-mono">
        © 2026 Quarto Sala Serviços Ltda — CNPJ 00.000.000/0001-00 — Atendimento Local em Conformidade com as
        Obrigações Técnicas e LGPD. Todos os direitos reservados.
      </div>
    </footer>
  );
}
