import React, { useState } from 'react';
import { Sparkles, Search, MapPin, ShieldCheck, CheckCircle2, Users } from 'lucide-react';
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
      className="relative pt-32 pb-24 md:pt-40 lg:pb-32 bg-gradient-to-b from-slate-50 via-emerald-50/20 to-white overflow-hidden"
    >
      {/* Background glow orbs */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-96 h-96 rounded-full bg-emerald-200/20 blur-3xl" />
        <div className="absolute bottom-[20%] right-[5%] w-96 h-96 rounded-full bg-teal-200/25 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Atendimento Exclusivo nos 92 Municípios do Rio de Janeiro (RJ)
          </div>

          {/* Mandatory SEO H1 */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-800 tracking-tight leading-tight">
            Serviços Residenciais e Condominiais com{' '}
            <span className="text-[#2B6E4F] underline decoration-emerald-200 decoration-4 underline-offset-4">
              Contrato Direto
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-600 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            Encontre profissionais qualificados no Estado do Rio de Janeiro para reformas, limpeza e manutenção com
            contato direto via WhatsApp. Atendimento nos 92 municípios fluminenses sem comissões abusivas.
          </p>

          {/* Search Bar Form */}
          <div className="w-full max-w-3xl mx-auto bg-white p-3 sm:p-5 rounded-3xl sm:rounded-full shadow-xl border border-slate-100 mt-10">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 w-full">
              {/* Service Select */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-2xl sm:rounded-full w-full sm:w-1/2 border border-slate-100 focus-within:border-emerald-400 focus-within:bg-white transition-all">
                <span className="text-xl shrink-0">📋</span>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-slate-700 w-full focus:outline-none cursor-pointer"
                >
                  <option value="">Selecione o Serviço...</option>
                  {CATEGORIES.map((cat) => (
                    <optgroup key={cat.id} label={`${cat.icon} ${cat.name}`}>
                      {SERVICES.filter((srv) => srv.categoryId === cat.id).map((srv) => (
                        <option key={srv.slug} value={srv.slug}>
                          {srv.icon} {srv.title}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              {/* RJ Municipality Select (All 92 municipalities grouped by RJ region) */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-2xl sm:rounded-full w-full sm:w-1/2 border border-slate-100 focus-within:border-emerald-400 focus-within:bg-white transition-all">
                <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-slate-700 w-full focus:outline-none cursor-pointer"
                  required
                >
                  <option value="">Escolha o Município (RJ)...</option>
                  {REGIONS.map((region) => (
                    <optgroup key={region.slug} label={region.name}>
                      {region.featuredCities.map((city) => (
                        <option key={city.citySlug} value={city.citySlug}>
                          {city.city} (RJ){city.isCapital ? ' ⭐ Capital' : ''}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="bg-[#2B6E4F] hover:bg-[#20533c] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-2xl sm:rounded-full w-full sm:w-auto transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4" /> Encontrar Agora
              </button>
            </form>
          </div>

          {/* Trust Guarantees */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 text-xs text-slate-500 font-bold max-w-xl mx-auto pt-3">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#2B6E4F]" /> Profissionais Verificados no RJ
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#2B6E4F]" /> Contato Direto via WhatsApp
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#2B6E4F]" /> Todos os 92 Municípios do RJ
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
