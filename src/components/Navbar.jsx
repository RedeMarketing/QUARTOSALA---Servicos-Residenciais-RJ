import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Search, User, Menu, X, MessageCircle } from 'lucide-react';
import { REGIONS, SERVICES, WHATSAPP_NUMBER } from '../data/catalog.js';
import { Link, useRouter } from '../utils/navigation.jsx';
import AirbnbIcon from './AirbnbIcon.jsx';

const AIRBNB_SUBMENU = [
  {
    label: 'Visão Geral / Serviços para Airbnb',
    to: '/airbnb',
    external: false,
  },
  {
    label: 'Limpeza entre Hóspedes (Turnover)',
    to: '/servicos/limpeza-entre-hospedes',
    external: false,
  },
  {
    label: 'Enxoval, Lavanderia e Amenities',
    to: '/servicos/troca-enxoval-airbnb',
    external: false,
  },
  {
    label: 'Vistoria e Reparos Rápidos para Anfitriões',
    to: '/servicos/manutencao-expressa-airbnb',
    external: false,
  },
  {
    label: 'Falar no WhatsApp (RJ)',
    to: `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20gostaria%20de%20contratar%20servi%C3%A7os%20para%20Airbnb%20no%20RJ.`,
    external: true,
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [regionDropdownOpen, setRegionDropdownOpen] = useState(false);
  const [airbnbDropdownOpen, setAirbnbDropdownOpen] = useState(false);
  const [mobileAirbnbOpen, setMobileAirbnbOpen] = useState(false);
  const airbnbMenuRef = useRef(null);
  const { route } = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close Airbnb dropdown on Escape or outside click
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setAirbnbDropdownOpen(false);
        setCategoryDropdownOpen(false);
        setRegionDropdownOpen(false);
        setMobileAirbnbOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (airbnbMenuRef.current && !airbnbMenuRef.current.contains(e.target)) {
        setAirbnbDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isHome = route.type === 'home';
  const isServices = route.type === 'services-index' || (route.type === 'service' && route.service?.categoryId !== 'airbnb');
  const isAirbnb = route.type === 'airbnb-hub' || (route.type === 'service' && route.service?.categoryId === 'airbnb');
  const isRegions = route.type === 'regions-index' || route.type === 'region';
  const isCities = route.type === 'cities-index' || route.type === 'city' || route.type === 'local-service';

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 w-full bg-white/95 backdrop-blur-md border-b border-stone-200/80 ${
        isScrolled ? 'h-[68px] shadow-sm' : 'h-[72px]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="relative flex items-center justify-center w-9 h-9 transition-transform group-hover:scale-105 duration-200">
            <svg
              className="w-full h-full"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="birdgrad-left-high" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1F5E3B" />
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
                fill="#1F5E3B"
              />
            </svg>
          </div>
          <div className="flex flex-col select-none">
            <span className="font-display font-extrabold text-[#0F172A] text-lg sm:text-xl tracking-tight leading-none">
              QUARTO <span className="text-[#1F5E3B]">SALA</span>
            </span>
            <span className="text-[10px] font-semibold text-slate-500 tracking-[0.16em] uppercase leading-none mt-1">
              Serviços Residenciais · RJ
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-6 text-xs font-bold text-slate-600">
          <Link
            to="/"
            className={`py-2 uppercase tracking-wider whitespace-nowrap transition-colors border-b-2 ${
              isHome
                ? 'text-[#0F172A] border-[#1F5E3B]'
                : 'border-transparent hover:text-[#1F5E3B]'
            }`}
          >
            Home
          </Link>

          {/* Airbnb Exclusive Submenu */}
          <div
            ref={airbnbMenuRef}
            className="relative py-2"
            onMouseEnter={() => setAirbnbDropdownOpen(true)}
            onMouseLeave={() => setAirbnbDropdownOpen(false)}
          >
            <button
              type="button"
              aria-expanded={airbnbDropdownOpen}
              aria-haspopup="menu"
              onClick={() => setAirbnbDropdownOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 uppercase tracking-wider whitespace-nowrap cursor-pointer outline-none transition-colors border-b-2 py-2 -my-2 ${
                isAirbnb
                  ? 'text-[#0F172A] border-[#FF385C]'
                  : 'border-transparent hover:text-[#FF385C]'
              }`}
            >
              <span className="relative w-5 h-5 rounded-full overflow-hidden shrink-0 bg-[#FF585F] inline-flex items-center justify-center">
                <img
                  src="/assets/aistudio/image_d8210a73.png"
                  alt=""
                  aria-hidden="true"
                  width={638}
                  height={480}
                  className="w-full h-full object-cover object-center scale-[1.11] select-none pointer-events-none"
                />
              </span>
              <span>Airbnb</span>
              <ChevronDown
                className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                  airbnbDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              role="menu"
              aria-label="Submenu Serviços para Airbnb"
              className={`absolute top-full left-0 mt-1 w-72 bg-white border border-stone-200/90 rounded-2xl shadow-lg transition-all duration-150 transform origin-top flex flex-col py-2.5 px-2 z-50 ${
                airbnbDropdownOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-1 pointer-events-none'
              }`}
            >
              {AIRBNB_SUBMENU.map((item) =>
                item.external ? (
                  <a
                    key={item.label}
                    href={item.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setAirbnbDropdownOpen(false)}
                    className="mt-1 pt-2.5 border-t border-stone-100 px-3 py-2 text-xs font-bold text-[#1F5E3B] hover:bg-[#EFF6F1] rounded-xl transition-colors flex items-center gap-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    role="menuitem"
                    onClick={() => setAirbnbDropdownOpen(false)}
                    className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#1F5E3B] hover:bg-[#FAF9F5] rounded-xl transition-colors"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Serviços Dropdown */}
          <div
            className="relative group py-2"
            onMouseEnter={() => setCategoryDropdownOpen(true)}
            onMouseLeave={() => setCategoryDropdownOpen(false)}
          >
            <Link
              to="/servicos"
              className={`flex items-center gap-1 uppercase tracking-wider whitespace-nowrap cursor-pointer outline-none transition-colors border-b-2 py-2 -my-2 ${
                isServices
                  ? 'text-[#0F172A] border-[#1F5E3B]'
                  : 'border-transparent hover:text-[#1F5E3B]'
              }`}
            >
              Serviços{' '}
              <ChevronDown
                className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                  categoryDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </Link>
            <div
              className={`absolute top-full left-0 mt-1 w-64 bg-white border border-stone-200/90 rounded-2xl shadow-lg transition-all duration-150 transform origin-top flex flex-col py-2.5 px-2 z-50 ${
                categoryDropdownOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-1 pointer-events-none'
              }`}
            >
              <Link
                to="/servicos/limpeza-airbnb"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#1F5E3B] hover:bg-[#FAF9F5] rounded-xl transition-colors"
              >
                Limpeza para Airbnb / Turnover
              </Link>
              <Link
                to="/servicos/faxineira"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#1F5E3B] hover:bg-[#FAF9F5] rounded-xl transition-colors"
              >
                Faxineira Residencial
              </Link>
              <Link
                to="/servicos/eletricista"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#1F5E3B] hover:bg-[#FAF9F5] rounded-xl transition-colors"
              >
                Eletricista Residencial
              </Link>
              <Link
                to="/servicos/encanador"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#1F5E3B] hover:bg-[#FAF9F5] rounded-xl transition-colors"
              >
                Encanador e Hidráulica
              </Link>
              <Link
                to="/servicos/pintor"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#1F5E3B] hover:bg-[#FAF9F5] rounded-xl transition-colors"
              >
                Pintor Profissional
              </Link>
              <Link
                to="/servicos/jardinagem"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#1F5E3B] hover:bg-[#FAF9F5] rounded-xl transition-colors"
              >
                Jardinagem e Paisagismo
              </Link>
              <Link
                to="/servicos/limpeza-condominio"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#1F5E3B] hover:bg-[#FAF9F5] rounded-xl transition-colors"
              >
                Serviços para Condomínios
              </Link>
              <div className="my-1.5 border-t border-stone-100" />
              <Link
                to="/servicos"
                onClick={() => setCategoryDropdownOpen(false)}
                className="px-3 py-2 text-xs font-bold text-[#1F5E3B] hover:bg-[#EFF6F1] rounded-xl transition-colors"
              >
                Ver Todos os {SERVICES.length} Serviços →
              </Link>
            </div>
          </div>

          {/* Regiões do RJ Dropdown */}
          <div
            className="relative group py-2"
            onMouseEnter={() => setRegionDropdownOpen(true)}
            onMouseLeave={() => setRegionDropdownOpen(false)}
          >
            <Link
              to="/regioes"
              className={`flex items-center gap-1 uppercase tracking-wider whitespace-nowrap cursor-pointer outline-none transition-colors border-b-2 py-2 -my-2 ${
                isRegions
                  ? 'text-[#0F172A] border-[#1F5E3B]'
                  : 'border-transparent hover:text-[#1F5E3B]'
              }`}
            >
              Regiões RJ{' '}
              <ChevronDown
                className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                  regionDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </Link>
            <div
              className={`absolute top-full left-0 mt-1 w-72 bg-white border border-stone-200/90 rounded-2xl shadow-lg transition-all duration-150 transform origin-top flex flex-col py-2.5 px-2 z-50 ${
                regionDropdownOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-1 pointer-events-none'
              }`}
            >
              {REGIONS.map((reg) => (
                <Link
                  key={reg.slug}
                  to={`/regioes/${reg.slug}`}
                  onClick={() => setRegionDropdownOpen(false)}
                  className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#1F5E3B] hover:bg-[#FAF9F5] rounded-xl transition-colors flex items-center justify-between"
                >
                  <span>{reg.name}</span>
                  <span className="text-[11px] text-slate-400 font-semibold">
                    {reg.featuredCities.length} cid.
                  </span>
                </Link>
              ))}
              <div className="my-1.5 border-t border-stone-100" />
              <Link
                to="/rj"
                onClick={() => setRegionDropdownOpen(false)}
                className="px-3 py-2 text-xs font-bold text-[#1F5E3B] hover:bg-[#EFF6F1] rounded-xl transition-colors"
              >
                Buscar nos 92 Municípios do RJ →
              </Link>
            </div>
          </div>

          <Link
            to="/rj"
            className={`py-2 uppercase tracking-wider whitespace-nowrap transition-colors border-b-2 ${
              isCities
                ? 'text-[#0F172A] border-[#1F5E3B]'
                : 'border-transparent hover:text-[#1F5E3B]'
            }`}
          >
            92 Cidades RJ
          </Link>
          <Link
            to="/#cadastro-cliente"
            className="py-2 uppercase tracking-wider whitespace-nowrap border-b-2 border-transparent hover:text-[#1F5E3B] transition-colors"
          >
            Cadastro
          </Link>
          <Link
            to="/#contato"
            className="py-2 uppercase tracking-wider whitespace-nowrap border-b-2 border-transparent hover:text-[#1F5E3B] transition-colors"
          >
            Contato
          </Link>
        </div>

        {/* Right Primary CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/#encontrar"
            className="bg-[#1F5E3B] hover:bg-[#17492E] text-white text-xs uppercase tracking-wider font-bold px-5 py-2.5 rounded-lg transition-colors shadow-xs flex items-center gap-1.5 whitespace-nowrap"
          >
            <Search className="w-3.5 h-3.5" /> Encontrar no RJ
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          <Link
            to="/rj"
            className="bg-[#1F5E3B] hover:bg-[#17492E] text-white p-2 rounded-lg transition-colors flex items-center justify-center"
            title="Buscar Município do RJ"
            aria-label="Buscar Município do RJ"
          >
            <Search className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menu"
            aria-expanded={mobileMenuOpen}
            className="p-2 text-slate-700 hover:text-[#1F5E3B] hover:bg-[#FAF9F5] rounded-lg transition-colors outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 px-4 pt-3 pb-5 space-y-3 shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col space-y-1 text-sm font-bold text-slate-700">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 hover:bg-[#FAF9F5] rounded-xl text-[#0F172A] uppercase tracking-wider text-xs"
            >
              Home
            </Link>

            {/* Mobile Airbnb Accordion */}
            <div className="rounded-xl border border-stone-200/80 overflow-hidden bg-[#FAF9F5]/60">
              <button
                type="button"
                aria-expanded={mobileAirbnbOpen}
                onClick={() => setMobileAirbnbOpen((prev) => !prev)}
                className="w-full py-2.5 px-3 flex items-center justify-between text-[#0F172A] uppercase tracking-wider text-xs font-bold cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <AirbnbIcon className="w-4 h-4 text-[#FF385C]" />
                  Airbnb
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                    mobileAirbnbOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAirbnbOpen && (
                <div className="flex flex-col px-2 pb-2 space-y-1 bg-white border-t border-stone-100">
                  {AIRBNB_SUBMENU.map((item) =>
                    item.external ? (
                      <a
                        key={item.label}
                        href={item.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setMobileAirbnbOpen(false);
                          setMobileMenuOpen(false);
                        }}
                        className="py-2 px-3 rounded-lg text-xs font-bold text-[#1F5E3B] hover:bg-[#EFF6F1] flex items-center gap-2"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.label}</span>
                      </a>
                    ) : (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => {
                          setMobileAirbnbOpen(false);
                          setMobileMenuOpen(false);
                        }}
                        className="py-2 px-3 rounded-lg text-xs font-semibold text-slate-700 hover:bg-[#FAF9F5] hover:text-[#1F5E3B]"
                      >
                        {item.label}
                      </Link>
                    )
                  )}
                </div>
              )}
            </div>

            <Link
              to="/servicos"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 hover:bg-[#FAF9F5] rounded-xl text-[#0F172A] uppercase tracking-wider text-xs"
            >
              Todos os Serviços
            </Link>
            <Link
              to="/rj"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 hover:bg-[#FAF9F5] rounded-xl text-[#1F5E3B] uppercase tracking-wider text-xs"
            >
              Todos os 92 Municípios do RJ
            </Link>
            <Link
              to="/regioes"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 hover:bg-[#FAF9F5] rounded-xl text-[#0F172A] uppercase tracking-wider text-xs"
            >
              Regiões do Rio de Janeiro
            </Link>
            <Link
              to="/#cadastro-cliente"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 hover:bg-[#FAF9F5] rounded-xl text-[#0F172A] uppercase tracking-wider text-xs"
            >
              Cadastro
            </Link>
            <Link
              to="/#contato"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 hover:bg-[#FAF9F5] rounded-xl text-[#0F172A] uppercase tracking-wider text-xs"
            >
              Contato
            </Link>
          </div>
          <div className="pt-3 border-t border-stone-200 grid grid-cols-2 gap-2">
            <Link
              to="/#cadastro-cliente"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-stone-200 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-[#FAF9F5]"
            >
              <User className="w-3.5 h-3.5" /> Cadastro
            </Link>
            <Link
              to="/rj"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#1F5E3B] text-white text-xs font-bold uppercase tracking-wider"
            >
              <Search className="w-3.5 h-3.5" /> Buscar no RJ
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
