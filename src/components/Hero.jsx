import React, { useState } from 'react';
import { Search, Check } from 'lucide-react';
import { CATEGORIES, REGIONS, SERVICES, isValidCombinedRoute } from '../data/catalog.js';
import { useRouter } from '../utils/navigation.jsx';

export default function Hero({ onSearch }) {
  const [selectedService, setSelectedService] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const { navigate } = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(selectedService, selectedCity);
    }

    if (selectedService && selectedCity) {
      if (isValidCombinedRoute(selectedCity, selectedService)) {
        navigate(`/rj/${selectedCity}/${selectedService}`);
      } else {
        navigate(`/rj/${selectedCity}`);
      }
      return;
    }

    if (selectedCity) {
      navigate(`/rj/${selectedCity}`);
      return;
    }

    if (selectedService) {
      navigate(`/servicos/${selectedService}`);
      return;
    }

    const target = document.getElementById('cidades-rj') || document.getElementById('cadastro-cliente');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="encontrar"
      className="relative mt-[68px] lg:mt-[72px] min-h-[540px] sm:min-h-[590px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#0F1E16]"
    >
      {/* Full-bleed photographic backdrop */}
      <img
        src="/images/quarto-sala-servicos-residenciais-rio-de-janeiro-contrato-direto.webp"
        alt="Residência moderna iluminada no Rio de Janeiro atendida por profissionais da Quarto Sala Serviços"
        width={1600}
        height={900}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Directional contrast scrim for WCAG AA+ readability on left-aligned headline and search bar */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#09150F]/88 via-[#09150F]/58 to-[#09150F]/22"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#09150F]/65 via-transparent to-[#09150F]/20"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 sm:py-16 lg:py-20">
        {/* Left-aligned headline & proposition */}
        <div className="max-w-2xl space-y-5 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] font-bold uppercase tracking-[0.14em]">
            <span aria-hidden="true" className="text-amber-300">✦</span>
            Atendimento exclusivo no Estado do Rio de Janeiro
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-white tracking-tight leading-[1.07] text-balance drop-shadow-sm">
            Contrato Direto pelo WhatsApp no RJ
          </h1>

          <p className="text-white/90 text-sm sm:text-base lg:text-lg max-w-xl leading-relaxed font-medium">
            Encontre profissionais qualificados para reformas, limpeza e manutenção com contato direto via WhatsApp.
            Sem taxas, sem intermediários nos 92 municípios fluminenses.
          </p>
        </div>

        {/* Centered floating search bar */}
        <div className="mt-9 sm:mt-11 max-w-4xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl md:rounded-full p-2.5 sm:p-3 shadow-[0_24px_60px_rgba(0,0,0,0.32)] border border-white/90 flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-0"
          >
            {/* Service field */}
            <div className="flex-1 px-4 py-2 md:py-1.5 md:border-r border-stone-200 min-w-0">
              <label
                htmlFor="hero-service-select"
                className="block text-[11px] font-semibold text-slate-500 mb-0.5"
              >
                O que você precisa?
              </label>
              <select
                id="hero-service-select"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-transparent text-sm font-bold text-[#0F172A] focus:outline-none cursor-pointer truncate pr-2"
              >
                <option value="">Escolha o serviço</option>
                {CATEGORIES.map((cat) => (
                  <optgroup key={cat.id} label={cat.name}>
                    {SERVICES.filter((srv) => srv.categoryId === cat.id).map((srv) => (
                      <option key={srv.slug} value={srv.slug}>
                        {srv.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* Municipality field */}
            <div className="flex-1 px-4 py-2 md:py-1.5 min-w-0">
              <label
                htmlFor="hero-city-select"
                className="block text-[11px] font-semibold text-slate-500 mb-0.5"
              >
                Onde?
              </label>
              <select
                id="hero-city-select"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full bg-transparent text-sm font-bold text-[#0F172A] focus:outline-none cursor-pointer truncate pr-2"
                required
              >
                <option value="">Cidade no RJ</option>
                {REGIONS.map((region) => (
                  <optgroup key={region.slug} label={region.name}>
                    {region.featuredCities.map((city) => (
                      <option key={city.citySlug} value={city.citySlug}>
                        {city.city} (RJ){city.isCapital ? ' — Capital' : ''}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              className="bg-[#1F5E3B] hover:bg-[#17492E] text-white font-bold text-sm px-7 py-3.5 rounded-xl md:rounded-full transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-sm"
            >
              <Search className="w-4 h-4" />
              Buscar Profissional
            </button>
          </form>

          {/* Trust bar */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-white/95">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-300" />
              Contato Direto via WhatsApp
            </span>
            <span className="hidden sm:inline text-white/40" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-300" />
              Sem Taxas de Intermediação
            </span>
            <span className="hidden sm:inline text-white/40" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-300" />
              92 Cidades Fluminenses
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
