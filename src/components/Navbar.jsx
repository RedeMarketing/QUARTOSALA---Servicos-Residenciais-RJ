import React, { useState, useEffect } from 'react';
import { ChevronDown, Search, User, Menu, X } from 'lucide-react';
import { Link } from '../utils/navigation.jsx';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [regionDropdownOpen, setRegionDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md ${
        isScrolled ? 'py-3 shadow-md' : 'py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative flex items-center justify-center w-9 h-9 transition-transform group-hover:scale-105 duration-300">
            <svg
              className="w-full h-full drop-shadow-sm"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="birdgrad-left-high" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2B6E4F" />
                  <stop offset="100%" stopColor="#3ca884" />
                </linearGradient>
                <linearGradient id="birdgrad-right-high" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3c96a7" />
                  <stop offset="100%" stopColor="#1a73e8" />
                </linearGradient>
                <linearGradient id="birdgrad-left-low" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ff5a36" />
                </linearGradient>
                <linearGradient id="birdgrad-right-low" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <path
                d="M48 40 C34 26, 16 28, 12 40 C8 50, 18 64, 34 60 C40 58.5, 45 52, 48 40 Z"
                fill="url(#birdgrad-left-high)"
              />
              <path
                d="M52 40 C66 26, 84 28, 88 40 C92 50, 82 64, 66 60 C60 58.5, 55 52, 52 40 Z"
                fill="url(#birdgrad-right-high)"
              />
              <path
                d="M47 50 C38 58, 25 68, 28 80 C30 88, 42 85, 48 74 C50 70, 49 58, 47 50 Z"
                fill="url(#birdgrad-left-low)"
              />
              <path
                d="M53 50 C62 58, 75 68, 72 80 C70 88, 58 85, 52 74 C50 70, 51 58, 53 50 Z"
                fill="url(#birdgrad-right-low)"
              />
              <path
                d="M50 20 C46 20, 43 28, 46 36 C48 42, 52 42, 54 36 C57 28, 54 20, 50 20 Z"
                fill="#3c96a7"
              />
            </svg>
          </div>
          <div className="flex flex-col select-none">
            <span className="font-extrabold text-[#0f172a] text-lg sm:text-xl tracking-tight leading-none">
              QUARTO <span className="text-[#2B6E4F]">SALA</span>
            </span>
            <span className="text-[10px] font-semibold text-slate-400 tracking-widest uppercase leading-none mt-1">
              Serviços Residenciais
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6 text-[13px] font-bold text-slate-600">
          <Link to="/" className="hover:text-[#2B6E4F] transition-colors uppercase tracking-wider">
            Home
          </Link>

          {/* Serviços Dropdown */}
          <div
            className="relative group py-2"
            onMouseEnter={() => setCategoryDropdownOpen(true)}
            onMouseLeave={() => setCategoryDropdownOpen(false)}
          >
            <Link
              to="/servicos"
              className="flex items-center gap-1 hover:text-[#2B6E4F] transition-colors uppercase tracking-wider cursor-pointer outline-none"
            >
              Serviços{' '}
              <ChevronDown
                className={`w-3.5 h-3.5 opacity-60 transition-transform duration-300 ${
                  categoryDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </Link>
            <div
              className={`absolute top-full left-0 mt-1 w-64 bg-white border border-slate-100 rounded-2xl shadow-xl transition-all duration-200 transform origin-top flex flex-col py-3 px-2 z-50 ${
                categoryDropdownOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-2 pointer-events-none'
              }`}
            >
              <Link
                to="/servicos/faxineira"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-2"
              >
                <span className="text-sm">🧹</span> Faxineira Residencial
              </Link>
              <Link
                to="/servicos/eletricista"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-2"
              >
                <span className="text-sm">⚡</span> Eletricista Residencial
              </Link>
              <Link
                to="/servicos/encanador"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-2"
              >
                <span className="text-sm">🔧</span> Encanador
              </Link>
              <Link
                to="/servicos/pintor"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-2"
              >
                <span className="text-sm">🎨</span> Pintor Profissional
              </Link>
              <Link
                to="/servicos/cuidador-idosos"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-2"
              >
                <span className="text-sm">👵</span> Cuidador de Idosos
              </Link>
              <Link
                to="/servicos/jardinagem"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-2"
              >
                <span className="text-sm">🌿</span> Jardinagem e Paisagismo
              </Link>
              <Link
                to="/servicos/limpeza-condominio"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-2"
              >
                <span className="text-sm">🏢</span> Serviços para Condomínios
              </Link>
              <div className="my-1 border-t border-slate-100" />
              <Link
                to="/servicos"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-extrabold text-[#2B6E4F] hover:bg-emerald-50 rounded-xl transition-colors"
              >
                Ver Todos os Serviços →
              </Link>
            </div>
          </div>

          {/* Regiões Dropdown */}
          <div
            className="relative group py-2"
            onMouseEnter={() => setRegionDropdownOpen(true)}
            onMouseLeave={() => setRegionDropdownOpen(false)}
          >
            <Link
              to="/regioes"
              className="flex items-center gap-1 hover:text-[#2B6E4F] transition-colors uppercase tracking-wider cursor-pointer outline-none"
            >
              Regiões{' '}
              <ChevronDown
                className={`w-3.5 h-3.5 opacity-60 transition-transform duration-300 ${
                  regionDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </Link>
            <div
              className={`absolute top-full left-0 mt-1 w-60 bg-white border border-slate-100 rounded-2xl shadow-xl transition-all duration-200 transform origin-top flex flex-col py-3 px-2 z-50 ${
                regionDropdownOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-2 pointer-events-none'
              }`}
            >
              <Link
                to="/regioes/sudeste"
                onClick={() => setRegionDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between"
              >
                <span>Sudeste</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 py-0.5 px-2 rounded-full font-mono font-bold">
                  SP, RJ, MG, ES
                </span>
              </Link>
              <Link
                to="/regioes/sul"
                onClick={() => setRegionDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between"
              >
                <span>Sul</span>
                <span className="text-[10px] bg-slate-100 text-slate-600 py-0.5 px-2 rounded-full font-mono font-bold">
                  PR, RS, SC
                </span>
              </Link>
              <Link
                to="/regioes/centro-oeste"
                onClick={() => setRegionDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between"
              >
                <span>Centro-Oeste</span>
                <span className="text-[10px] bg-slate-100 text-slate-600 py-0.5 px-2 rounded-full font-mono font-bold">
                  DF, GO, MT, MS
                </span>
              </Link>
              <Link
                to="/regioes/nordeste"
                onClick={() => setRegionDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between"
              >
                <span>Nordeste</span>
                <span className="text-[10px] bg-slate-100 text-slate-600 py-0.5 px-2 rounded-full font-mono font-bold">
                  BA, CE, PE +
                </span>
              </Link>
              <Link
                to="/regioes/norte"
                onClick={() => setRegionDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#2B6E4F] hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between"
              >
                <span>Norte</span>
                <span className="text-[10px] bg-slate-100 text-slate-600 py-0.5 px-2 rounded-full font-mono font-bold">
                  AM, PA +
                </span>
              </Link>
              <div className="my-1 border-t border-slate-100" />
              <Link
                to="/regioes"
                onClick={() => setRegionDropdownOpen(false)}
                className="px-3 py-2 text-xs font-extrabold text-[#2B6E4F] hover:bg-emerald-50 rounded-xl transition-colors"
              >
                Ver Todas as Regiões →
              </Link>
            </div>
          </div>

          <Link to="/#para-clientes" className="hover:text-[#2B6E4F] transition-colors uppercase tracking-wider">
            Para Clientes
          </Link>
          <Link to="/#cadastro-cliente" className="hover:text-[#2B6E4F] transition-colors uppercase tracking-wider">
            Para Profissionais
          </Link>
          <Link to="/#cidades-brasil" className="hover:text-[#2B6E4F] transition-colors uppercase tracking-wider">
            Cidades
          </Link>
          <Link to="/#contato" className="hover:text-[#2B6E4F] transition-colors uppercase tracking-wider">
            Contato
          </Link>
        </div>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/#cadastro-cliente"
            className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-[#2B6E4F] font-bold uppercase tracking-wider transition-colors mr-2 px-3 py-2 rounded-full hover:bg-slate-50"
          >
            <User className="w-4 h-4" /> Conta
          </Link>
          <Link
            to="/#encontrar"
            className="bg-[#2B6E4F] hover:bg-[#20533c] text-white text-xs uppercase tracking-wider font-extrabold px-5 py-2.5 rounded-full transition-all shadow-md hover:shadow-lg flex items-center gap-1.5 shrink-0"
          >
            <Search className="w-3.5 h-3.5" /> Encontrar Profissional
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center gap-2">
          <Link
            to="/#encontrar"
            className="bg-[#2B6E4F] hover:bg-[#20533c] text-white p-2.5 rounded-full shadow-md transition-all text-xs flex items-center justify-center"
            title="Buscar Profissional"
          >
            <Search className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menu"
            className="p-2 text-slate-600 hover:text-[#2B6E4F] hover:bg-slate-100 rounded-full transition-colors outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="flex flex-col space-y-2 text-sm font-bold text-slate-700">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 hover:bg-slate-50 rounded-xl text-slate-800 uppercase tracking-wider"
            >
              Home
            </Link>
            <Link
              to="/servicos"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 hover:bg-slate-50 rounded-xl text-slate-800 uppercase tracking-wider"
            >
              Todos os Serviços
            </Link>
            <Link
              to="/regioes"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 hover:bg-slate-50 rounded-xl text-slate-800 uppercase tracking-wider"
            >
              Regiões do Brasil
            </Link>
            <Link
              to="/#para-clientes"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 hover:bg-slate-50 rounded-xl text-slate-800 uppercase tracking-wider"
            >
              Para Clientes
            </Link>
            <Link
              to="/#cadastro-cliente"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 hover:bg-slate-50 rounded-xl text-slate-800 uppercase tracking-wider"
            >
              Para Profissionais
            </Link>
            <Link
              to="/#contato"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 hover:bg-slate-50 rounded-xl text-slate-800 uppercase tracking-wider"
            >
              Contato
            </Link>
          </div>
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              to="/#cadastro-cliente"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50"
            >
              <User className="w-4 h-4" /> Acessar Conta
            </Link>
            <Link
              to="/#encontrar"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#2B6E4F] text-white text-xs font-extrabold uppercase tracking-wider shadow-md"
            >
              <Search className="w-4 h-4" /> Encontrar Profissional Agora
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
