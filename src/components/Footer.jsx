import React from 'react';
import { Home, Info, Shield, FileText, Phone } from 'lucide-react';
import { REGIONS, SERVICES, WHATSAPP_DISPLAY } from '../data/catalog.js';
import { Link } from '../utils/navigation.jsx';

export default function Footer() {
  return (
    <footer className="bg-[#0B1610] text-white pt-16 pb-10 px-6 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 text-left">
        {/* Col 1: Brand */}
        <div className="md:col-span-4 space-y-5">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center w-9 h-9">
              <svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="birdgrad-left-high-footer" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1F5E3B" />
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
                  fill="#3ca884"
                />
              </svg>
            </div>
            <div className="flex flex-col select-none">
              <span className="font-display font-extrabold text-white text-lg tracking-tight leading-none">
                QUARTO <span className="text-emerald-400">SALA</span>
              </span>
              <span className="text-[10px] font-semibold text-emerald-100/60 tracking-[0.16em] uppercase leading-none mt-1">
                Serviços Residenciais · RJ
              </span>
            </div>
          </Link>

          <p className="text-emerald-100/75 text-xs sm:text-sm max-w-xs leading-relaxed font-medium">
            Plataforma confiável para serviços residenciais e condominiais exclusivamente no Estado do Rio de Janeiro,
            com atendimento em todos os 92 municípios fluminenses.
          </p>

          <div className="inline-flex items-center gap-2 border border-emerald-800/70 bg-emerald-950/60 px-3 py-2 rounded-xl">
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs text-emerald-200 font-semibold">
              WhatsApp RJ: {WHATSAPP_DISPLAY}
            </span>
          </div>
        </div>

        {/* Col 2: Serviços Chave */}
        <div className="md:col-span-3 space-y-4">
          <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider">
            Serviços Chave no RJ
          </p>
          <ul className="space-y-2.5 text-emerald-100/75 text-xs font-medium">
            <li>
              <Link to="/servicos/faxineira" className="hover:text-white transition-colors">
                Faxineira Residencial
              </Link>
            </li>
            <li>
              <Link to="/airbnb" className="hover:text-white transition-colors">
                Serviços para Airbnb
              </Link>
            </li>
            <li>
              <Link to="/servicos/limpeza-airbnb" className="hover:text-white transition-colors">
                Limpeza para Airbnb / Turnover
              </Link>
            </li>
            <li>
              <Link to="/servicos/jardinagem" className="hover:text-white transition-colors">
                Jardinagem e Paisagismo
              </Link>
            </li>
            <li>
              <Link to="/servicos/eletricista" className="hover:text-white transition-colors">
                Eletricista e Reformas
              </Link>
            </li>
            <li>
              <Link to="/servicos/limpeza-condominio" className="hover:text-white transition-colors">
                Serviços para Condomínios
              </Link>
            </li>
            <li>
              <Link to="/servicos" className="text-emerald-300 hover:text-white font-semibold transition-colors">
                Ver todos os {SERVICES.length} serviços →
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Regiões do Rio de Janeiro */}
        <div className="md:col-span-2 space-y-4">
          <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider">
            Regiões do RJ
          </p>
          <ul className="space-y-2 text-emerald-100/75 text-xs font-medium">
            {REGIONS.map((reg) => (
              <li key={reg.slug}>
                <Link
                  to={`/regioes/${reg.slug}`}
                  className="hover:text-white transition-colors flex items-center justify-between gap-2"
                >
                  <span className="truncate">{reg.name}</span>
                  <span className="text-[11px] text-emerald-200/60 shrink-0">
                    {reg.featuredCities.length}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link to="/rj" className="text-emerald-300 hover:text-white font-semibold transition-colors">
                Ver 92 municípios →
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Institucional & LGPD */}
        <div className="md:col-span-3 space-y-4">
          <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider">
            Institucional &amp; LGPD
          </p>
          <ul className="space-y-2.5 text-emerald-100/75 text-xs font-medium">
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
              <Link to="/rj" className="flex items-center gap-2 hover:text-white transition-colors">
                <Shield className="w-4 h-4 text-emerald-400" /> 92 Municípios do RJ
              </Link>
            </li>
            <li>
              <Link to="/regioes" className="flex items-center gap-2 hover:text-white transition-colors">
                <Shield className="w-4 h-4 text-emerald-400" /> Regiões do Rio de Janeiro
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
      <div className="max-w-7xl mx-auto mt-14 pt-6 border-t border-emerald-950 text-center text-emerald-100/55 text-xs">
        © 2026 Quarto Sala Serviços — Atendimento em todos os 92 municípios do Estado do Rio de Janeiro (RJ) · WhatsApp{' '}
        {WHATSAPP_DISPLAY}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
