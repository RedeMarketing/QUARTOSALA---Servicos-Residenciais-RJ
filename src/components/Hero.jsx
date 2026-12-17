import React, { useState } from 'react';
import { Sparkles, Search, MapPin, ShieldCheck, CheckCircle2, Users } from 'lucide-react';
import { useRouter } from '../utils/navigation.jsx';

const CITY_UF_MAP = {
  'sao-paulo': 'sp',
  'rio-de-janeiro': 'rj',
  marica: 'rj',
  niteroi: 'rj',
  'sao-goncalo': 'rj',
  'belo-horizonte': 'mg',
  vitoria: 'es',
  campinas: 'sp',
  santos: 'sp',
  'ribeirao-preto': 'sp',
  curitiba: 'pr',
  'porto-alegre': 'rs',
  florianopolis: 'sc',
  joinville: 'sc',
  'caxias-do-sul': 'rs',
  londrina: 'pr',
  brasilia: 'df',
  goiania: 'go',
  cuiaba: 'mt',
  'campo-grande': 'ms',
  anapolis: 'go',
  'aparecida-de-goiania': 'go',
  salvador: 'ba',
  fortaleza: 'ce',
  recife: 'pe',
  natal: 'rn',
  'sao-luis': 'ma',
  teresina: 'pi',
  'joao-pessoa': 'pb',
  maceio: 'al',
  aracaju: 'se',
  'feira-de-santana': 'ba',
  'juazeiro-do-norte': 'ce',
  manaus: 'am',
  belem: 'pa',
  palmas: 'to',
  macapa: 'ap',
  'boa-vista': 'rr',
  'rio-branco': 'ac',
  'porto-velho': 'ro',
  parauapebas: 'pa',
  santarem: 'pa',
};

export default function Hero({ onSearch }) {
  const [selectedService, setSelectedService] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const { navigate } = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(selectedService, selectedCity);
    }

    const uf = CITY_UF_MAP[selectedCity];
    if (selectedService && uf && selectedCity) {
      navigate(`/${uf}/${selectedCity}/${selectedService}`);
      return;
    }

    if (selectedService) {
      navigate(`/servicos/${selectedService}`);
      return;
    }

    const target = document.getElementById('para-clientes') || document.getElementById('cadastro-cliente');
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-800 text-xs font-bold uppercase tracking-wider animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Profissionais Qualificados com Contrato Direto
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
            Encontre profissionais qualificados para reformas, limpeza e manutenção com contato direto via WhatsApp.
            Sem comissões abusivas, com orçamentos rápidos e atendimento garantido na sua cidade.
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
                  required
                >
                  <option value="">Selecione o Serviço...</option>
                  <optgroup label="🧹 Limpeza e Conservação">
                    <option value="faxineira">🧹 Faxineira Residencial</option>
                    <option value="limpeza-condominio">🏢 Limpeza de Condomínio</option>
                    <option value="limpeza-pos-obra">🏗️ Limpeza Pós-Obra</option>
                    <option value="higienizacao-estofados">🛋️ Higienização de Estofados</option>
                    <option value="limpeza-caixa-dagua">💧 Limpeza de Caixa d'Água</option>
                    <option value="lavanderia">👕 Lavanderia e Passadoria</option>
                  </optgroup>
                  <optgroup label="👵 Cuidadores e Saúde">
                    <option value="cuidador-idosos">👴 Cuidador de Idosos</option>
                    <option value="acompanhante-hospitalar">🏥 Acompanhante Hospitalar</option>
                    <option value="baba">👶 Babá</option>
                    <option value="enfermeiro-domiciliar">💉 Enfermeiro Domiciliar</option>
                    <option value="terapeuta-occupacional">🧠 Terapeuta Ocupacional</option>
                  </optgroup>
                  <optgroup label="🌿 Jardinagem e Paisagismo">
                    <option value="jardinagem">🌸 Jardinagem Residencial</option>
                    <option value="paisagismo">🌳 Paisagismo</option>
                    <option value="corte-grama">✂️ Corte de Grama</option>
                    <option value="podacao-arvores">✂️🌳 Podação de Árvores</option>
                    <option value="irrigacao">💦 Irrigação Automática</option>
                  </optgroup>
                  <optgroup label="🔧 Manutenção e Reformas">
                    <option value="eletricista">⚡ Eletricista</option>
                    <option value="encanador">🔧 Encanador</option>
                    <option value="pintor">🎨 Pintor</option>
                    <option value="reforma-residencial">🏠 Reforma Residencial</option>
                    <option value="pequenos-reparos">🛠️ Pequenos Reparos</option>
                    <option value="ar-condicionado">❄️ Instalação de Ar Condicionado</option>
                    <option value="montador-moveis">🪑 Montador de Móveis</option>
                  </optgroup>
                  <optgroup label="🏢 Serviços para Condomínios">
                    <option value="portaria-remota">📹 Portaria Remota</option>
                    <option value="limpeza-areas-comuns">🧹 Limpeza de Áreas Comuns</option>
                    <option value="manutencao-elevadores">🔼 Manutenção de Elevadores</option>
                    <option value="seguranca-condominio">🔒 Segurança Patrimonial</option>
                    <option value="gestao-condominios">📊 Gestão de Condomínios</option>
                  </optgroup>
                </select>
              </div>

              {/* City Select */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-2xl sm:rounded-full w-full sm:w-1/2 border border-slate-100 focus-within:border-emerald-400 focus-within:bg-white transition-all">
                <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-slate-700 w-full focus:outline-none cursor-pointer"
                  required
                >
                  <option value="">Escolha a Cidade / Estado...</option>
                  <optgroup label="Região Sudeste">
                    <option value="sao-paulo">São Paulo (SP) ⭐ Capital</option>
                    <option value="rio-de-janeiro">Rio de Janeiro (RJ) ⭐ Capital</option>
                    <option value="marica">Maricá (RJ)</option>
                    <option value="niteroi">Niterói (RJ)</option>
                    <option value="sao-goncalo">São Gonçalo (RJ)</option>
                    <option value="belo-horizonte">Belo Horizonte (MG) ⭐ Capital</option>
                    <option value="vitoria">Vitória (ES) ⭐ Capital</option>
                    <option value="campinas">Campinas (SP)</option>
                    <option value="santos">Santos (SP)</option>
                    <option value="ribeirao-preto">Ribeirão Preto (SP)</option>
                  </optgroup>
                  <optgroup label="Região Sul">
                    <option value="curitiba">Curitiba (PR) ⭐ Capital</option>
                    <option value="porto-alegre">Porto Alegre (RS) ⭐ Capital</option>
                    <option value="florianopolis">Florianópolis (SC) ⭐ Capital</option>
                    <option value="joinville">Joinville (SC)</option>
                    <option value="caxias-do-sul">Caxias do Sul (RS)</option>
                    <option value="londrina">Londrina (PR)</option>
                  </optgroup>
                  <optgroup label="Região Centro-Oeste">
                    <option value="brasilia">Brasília (DF) ⭐ Capital</option>
                    <option value="goiania">Goiânia (GO) ⭐ Capital</option>
                    <option value="cuiaba">Cuiabá (MT) ⭐ Capital</option>
                    <option value="campo-grande">Campo Grande (MS) ⭐ Capital</option>
                    <option value="anapolis">Anápolis (GO)</option>
                    <option value="aparecida-de-goiania">Aparecida de Goiânia (GO)</option>
                  </optgroup>
                  <optgroup label="Região Nordeste">
                    <option value="salvador">Salvador (BA) ⭐ Capital</option>
                    <option value="fortaleza">Fortaleza (CE) ⭐ Capital</option>
                    <option value="recife">Recife (PE) ⭐ Capital</option>
                    <option value="natal">Natal (RN) ⭐ Capital</option>
                    <option value="sao-luis">São Luís (MA) ⭐ Capital</option>
                    <option value="teresina">Teresina (PI) ⭐ Capital</option>
                    <option value="joao-pessoa">João Pessoa (PB) ⭐ Capital</option>
                    <option value="maceio">Maceió (AL) ⭐ Capital</option>
                    <option value="aracaju">Aracaju (SE) ⭐ Capital</option>
                    <option value="feira-de-santana">Feira de Santana (BA)</option>
                    <option value="juazeiro-do-norte">Juazeiro do Norte (CE)</option>
                  </optgroup>
                  <optgroup label="Região Norte">
                    <option value="manaus">Manaus (AM) ⭐ Capital</option>
                    <option value="belem">Belém (PA) ⭐ Capital</option>
                    <option value="palmas">Palmas (TO) ⭐ Capital</option>
                    <option value="macapa">Macapá (AP) ⭐ Capital</option>
                    <option value="boa-vista">Boa Vista (RR) ⭐ Capital</option>
                    <option value="rio-branco">Rio Branco (AC) ⭐ Capital</option>
                    <option value="porto-velho">Porto Velho (RO) ⭐ Capital</option>
                    <option value="parauapebas">Parauapebas (PA)</option>
                    <option value="santarem">Santarém (PA)</option>
                  </optgroup>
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
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 text-xs text-slate-500 font-bold max-w-lg mx-auto pt-3">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#2B6E4F]" /> Profissionais Verificados
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#2B6E4F]" /> Contato Direto via WhatsApp
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#2B6E4F]" /> Orçamento 100% Grátis
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
