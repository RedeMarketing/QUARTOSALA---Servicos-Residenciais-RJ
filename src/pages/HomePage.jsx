import React, { useState } from 'react';
import Hero from '../components/Hero.jsx';
import CategoryGrid from '../components/CategoryGrid.jsx';
import CityLinksGrid from '../components/CityLinksGrid.jsx';
import { Link } from '../utils/navigation.jsx';
import {
  Globe,
  MapPin,
  Clock,
  Send,
  Mail,
  ShieldCheck,
  Eye,
  Code,
  CheckCircle2,
  HelpCircle,
  Briefcase,
} from 'lucide-react';

export default function HomePage() {
  const [selectedService, setSelectedService] = useState('faxineira');
  const [selectedCity, setSelectedCity] = useState('sao-paulo');
  const [previewMode, setPreviewMode] = useState('visual');

  const [onboardingTab, setOnboardingTab] = useState('cliente');
  const [clientForm, setClientForm] = useState({
    nome: '',
    email: '',
    whatsapp: '',
    cep: '',
    servico: 'faxineira',
    data: '',
    periodo: 'Manhã',
    descricao: '',
    lgpd: true,
  });

  const [proForm, setProForm] = useState({
    nome: '',
    email: '',
    whatsapp: '',
    cidade: 'sao-paulo',
    categoria: 'manutencao',
    experiencia: '3-5 anos',
    lgpd: true,
  });

  const [submittedMessage, setSubmittedMessage] = useState(null);
  const [contactMessage, setContactMessage] = useState('');
  const [activeChannel, setActiveChannel] = useState('Atendimento');

  const cityNamesMap = {
    'sao-paulo': { name: 'São Paulo', state: 'SP', price: 'R$ 160 a R$ 280 por dia' },
    'rio-de-janeiro': { name: 'Rio de Janeiro', state: 'RJ', price: 'R$ 150 a R$ 270 por dia' },
    marica: { name: 'Maricá', state: 'RJ', price: 'R$ 140 a R$ 250 por dia' },
    niteroi: { name: 'Niterói', state: 'RJ', price: 'R$ 160 a R$ 280 por dia' },
    campinas: { name: 'Campinas', state: 'SP', price: 'R$ 150 a R$ 260 por dia' },
    santos: { name: 'Santos', state: 'SP', price: 'R$ 150 a R$ 270 por dia' },
    'belo-horizonte': { name: 'Belo Horizonte', state: 'MG', price: 'R$ 140 a R$ 240 por dia' },
    vitoria: { name: 'Vitória', state: 'ES', price: 'R$ 140 a R$ 250 por dia' },
    curitiba: { name: 'Curitiba', state: 'PR', price: 'R$ 150 a R$ 260 por dia' },
    'porto-alegre': { name: 'Porto Alegre', state: 'RS', price: 'R$ 150 a R$ 270 por dia' },
    florianopolis: { name: 'Florianópolis', state: 'SC', price: 'R$ 160 a R$ 290 por dia' },
    brasilia: { name: 'Brasília', state: 'DF', price: 'R$ 170 a R$ 300 por dia' },
    goiania: { name: 'Goiânia', state: 'GO', price: 'R$ 140 a R$ 250 por dia' },
    salvador: { name: 'Salvador', state: 'BA', price: 'R$ 130 a R$ 230 por dia' },
    fortaleza: { name: 'Fortaleza', state: 'CE', price: 'R$ 130 a R$ 230 por dia' },
    recife: { name: 'Recife', state: 'PE', price: 'R$ 130 a R$ 240 por dia' },
    manaus: { name: 'Manaus', state: 'AM', price: 'R$ 140 a R$ 250 por dia' },
    belem: { name: 'Belém', state: 'PA', price: 'R$ 130 a R$ 240 por dia' },
  };

  const serviceNamesMap = {
    faxineira: 'Faxineira Residencial',
    'limpeza-condominio': 'Limpeza de Condomínio',
    'limpeza-pos-obra': 'Limpeza Pós-Obra',
    'higienizacao-estofados': 'Higienização de Estofados',
    'limpeza-caixa-dagua': "Limpeza de Caixa d'Água",
    lavanderia: 'Lavanderia e Passadoria',
    'cuidador-idosos': 'Cuidador de Idosos',
    'acompanhante-hospitalar': 'Acompanhante Hospitalar',
    baba: 'Babá',
    'enfermeiro-domiciliar': 'Enfermeiro Domiciliar',
    'terapeuta-occupacional': 'Terapeuta Ocupacional',
    jardinagem: 'Jardinagem Residencial',
    paisagismo: 'Paisagismo',
    'corte-grama': 'Corte de Grama',
    'podacao-arvores': 'Podação de Árvores',
    irrigacao: 'Irrigação Automática',
    eletricista: 'Eletricista',
    encanador: 'Encanador',
    pintor: 'Pintor',
    'reforma-residencial': 'Reforma Residencial',
    'pequenos-reparos': 'Pequenos Reparos',
    'ar-condicionado': 'Instalação de Ar Condicionado',
    'montador-moveis': 'Montador de Móveis',
    'portaria-remota': 'Portaria Remota',
    'limpeza-areas-comuns': 'Limpeza de Áreas Comuns',
    'manutencao-elevadores': 'Manutenção de Elevadores',
  };

  const currentCity = cityNamesMap[selectedCity] || {
    name: 'São Paulo',
    state: 'SP',
    price: 'R$ 160 a R$ 280 por dia',
  };

  const currentServiceName = serviceNamesMap[selectedService] || 'Faxineira Residencial';

  const handleHeroSearch = (service, city) => {
    if (service) {
      setSelectedService(service);
      setClientForm((prev) => ({ ...prev, servico: service }));
    }
    if (city) {
      setSelectedCity(city);
    }
  };

  const handleCategorySelectService = (serviceSlug) => {
    setSelectedService(serviceSlug);
    setClientForm((prev) => ({ ...prev, servico: serviceSlug }));
  };

  const handleClientSubmit = (e) => {
    e.preventDefault();
    const textMsg = encodeURIComponent(
      `Olá! Gostaria de um orçamento para ${currentServiceName} em ${currentCity.name} (${currentCity.state}).\nNome: ${clientForm.nome}\nData preferida: ${clientForm.data || 'A combinar'}\nPeríodo: ${clientForm.periodo}\nDetalhes: ${clientForm.descricao || 'Padrão'}`
    );
    setSubmittedMessage(
      `Solicitação enviada com sucesso para ${clientForm.nome}! Redirecionando para o WhatsApp do atendimento...`
    );
    setTimeout(() => {
      window.open(`https://wa.me/5522998463958?text=${textMsg}`, '_blank');
    }, 1200);
  };

  const handleProSubmit = (e) => {
    e.preventDefault();
    const textMsg = encodeURIComponent(
      `Olá! Quero me cadastrar como profissional na Quarto Sala.\nNome: ${proForm.nome}\nEspecialidade: ${proForm.categoria}\nCidade: ${proForm.cidade}\nExperiência: ${proForm.experiencia}`
    );
    setSubmittedMessage(
      `Cadastro iniciado, ${proForm.nome}! Vamos conectar seu perfil aos clientes da sua cidade via WhatsApp.`
    );
    setTimeout(() => {
      window.open(`https://wa.me/5522998463958?text=${textMsg}`, '_blank');
    }, 1200);
  };

  const handleQuickContact = (e) => {
    e.preventDefault();
    const textMsg = encodeURIComponent(
      `[${activeChannel}] Olá, equipe Quarto Sala! ${contactMessage}`
    );
    window.open(`https://wa.me/5522998463958?text=${textMsg}`, '_blank');
  };

  return (
    <>
      <Hero onSearch={handleHeroSearch} />

      <CategoryGrid onSelectService={handleCategorySelectService} />

      <CityLinksGrid />

      {/* Interactive Local Landing Preview Section */}
      <section id="para-clientes" className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2B6E4F] bg-emerald-50 px-3 py-1 rounded-full">
              Consulta Personalizada por Cidade
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] tracking-tight mt-4">
              Página de Atendimento na Sua Localidade
            </h2>
            <p className="text-slate-500 font-medium text-sm sm:text-base mt-2">
              Veja como funciona o atendimento direto para o serviço e cidade selecionados, ou acesse diretamente a página dedicada da sua localidade.
            </p>
          </div>

          {/* City & Service Selector Bar */}
          <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-5 mb-8 flex flex-col md:flex-row items-center gap-4 justify-between">
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <div className="flex flex-col w-full sm:w-auto">
                <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                  Selecione uma Cidade
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] min-w-[200px]"
                >
                  <option value="sao-paulo">São Paulo (SP)</option>
                  <option value="rio-de-janeiro">Rio de Janeiro (RJ)</option>
                  <option value="marica">Maricá (RJ)</option>
                  <option value="niteroi">Niterói (RJ)</option>
                  <option value="campinas">Campinas (SP)</option>
                  <option value="santos">Santos (SP)</option>
                  <option value="belo-horizonte">Belo Horizonte (MG)</option>
                  <option value="vitoria">Vitória (ES)</option>
                  <option value="curitiba">Curitiba (PR)</option>
                  <option value="porto-alegre">Porto Alegre (RS)</option>
                  <option value="florianopolis">Florianópolis (SC)</option>
                  <option value="brasilia">Brasília (DF)</option>
                  <option value="goiania">Goiânia (GO)</option>
                  <option value="salvador">Salvador (BA)</option>
                  <option value="fortaleza">Fortaleza (CE)</option>
                  <option value="recife">Recife (PE)</option>
                  <option value="manaus">Manaus (AM)</option>
                  <option value="belem">Belém (PA)</option>
                </select>
              </div>

              <div className="flex flex-col w-full sm:w-auto">
                <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                  Selecione um Serviço
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] min-w-[200px]"
                >
                  <option value="faxineira">🧹 Faxineira Residencial</option>
                  <option value="eletricista">⚡ Eletricista</option>
                  <option value="encanador">🔧 Encanador</option>
                  <option value="pintor">🎨 Pintor</option>
                  <option value="reforma-residencial">🏠 Reforma Residencial</option>
                  <option value="ar-condicionado">❄️ Instalação de Ar Condicionado</option>
                  <option value="limpeza-condominio">🏢 Limpeza de Condomínio</option>
                  <option value="cuidador-idosos">👴 Cuidador de Idosos</option>
                  <option value="jardinagem">🌸 Jardinagem Residencial</option>
                  <option value="higienizacao-estofados">🛋️ Higienização de Estofados</option>
                  <option value="limpeza-caixa-dagua">💧 Limpeza de Caixa d'Água</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2 w-full sm:w-auto self-end md:self-center flex-wrap">
              <button
                type="button"
                onClick={() => setPreviewMode('visual')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  previewMode === 'visual'
                    ? 'bg-[#2B6E4F] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Eye className="w-4 h-4" /> Ver Página Visual
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('schema')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  previewMode === 'schema'
                    ? 'bg-[#2B6E4F] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Code className="w-4 h-4" /> Inspecionar Schema.org
              </button>
            </div>
          </div>

          {/* Browser Mockup Window */}
          <div className="border border-slate-200 rounded-3xl overflow-hidden shadow-xl bg-white">
            <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center gap-3">
              <div className="flex gap-1.5 shrink-0">
                <span className="w-3 h-3 rounded-full bg-red-400 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-400 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-400 inline-block" />
              </div>
              <div className="bg-white border border-slate-200/70 rounded-lg px-3 py-1 text-xs text-slate-400 font-medium select-none truncate flex items-center gap-1.5 flex-1 max-w-xl">
                <Globe className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-slate-700 font-semibold font-mono text-[11px]">
                  https://www.quartosalaservicos.com.br/{currentCity.state.toLowerCase()}/{selectedCity}/{selectedService}
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-1 text-[10px] font-bold text-slate-400 select-none">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> ATENDIMENTO CERTIFICADO
              </div>
            </div>

            <div className="p-6 bg-slate-50 min-h-[460px] max-h-[600px] overflow-y-auto">
              {previewMode === 'visual' ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 max-w-3xl mx-auto text-left">
                  <div className="bg-[#f0f9ff] text-[#0369a1] border border-[#bae6fd] p-3 rounded-xl text-[10px] sm:text-xs font-semibold leading-normal font-mono">
                    <strong>Meta tags para {currentCity.name}:</strong>
                    <br />
                    &lt;title&gt;{currentServiceName} em {currentCity.name} ({currentCity.state}) | Quarto Sala Serviços&lt;/title&gt;
                    <br />
                    &lt;meta name="description" content="Contrate {currentServiceName} de confiança em {currentCity.name} ({currentCity.state}). Atendimento rápido para residências e condomínios com orçamento direto via WhatsApp." /&gt;
                  </div>

                  <div className="space-y-2 border-b border-slate-100 pb-5">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                      {currentServiceName} em {currentCity.name} — Contrate com Contato Direto
                    </h3>
                    <h4 className="text-sm sm:text-base font-semibold text-[#2B6E4F]">
                      Especialistas qualificados perto de você em {currentCity.name} ({currentCity.state}) com resposta ágil.
                    </h4>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      Visão Geral do Atendimento Local
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                      Buscando especialistas em <strong>{currentServiceName}</strong> em{' '}
                      <strong>
                        {currentCity.name} ({currentCity.state})
                      </strong>
                      ? A Quarto Sala Serviços reúne profissionais selecionados com histórico de avaliações positivas para
                      residências, apartamentos e condomínios. Sem intermediários burocráticos ou taxas surpresa, você
                      negocia diretamente pelo WhatsApp.
                    </p>
                  </div>

                  <div className="pt-3 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      Prestadores Disponíveis em {currentCity.name}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                        <div>
                          <p className="font-extrabold text-slate-800 text-xs sm:text-sm">Marcos Silva Azevedo</p>
                          <p className="text-[11px] text-[#2B6E4F] font-bold">Especialista em {currentServiceName}</p>
                          <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-400 font-bold">
                            <span>⭐ 4.98</span>
                            <span>(29 avaliações)</span>
                          </div>
                        </div>
                        <span className="text-[10px] bg-emerald-100 text-[#2B6E4F] py-1 px-2.5 rounded-full font-bold">
                          DISPONÍVEL
                        </span>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                        <div>
                          <p className="font-extrabold text-slate-800 text-xs sm:text-sm">Juliana Prates Reis</p>
                          <p className="text-[11px] text-[#2B6E4F] font-bold">Especialista em {currentServiceName}</p>
                          <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-400 font-bold">
                            <span>⭐ 4.92</span>
                            <span>(18 avaliações)</span>
                          </div>
                        </div>
                        <span className="text-[10px] bg-emerald-100 text-[#2B6E4F] py-1 px-2.5 rounded-full font-bold">
                          DISPONÍVEL
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-slate-100">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                        Área de Atendimento
                      </h4>
                      <div className="bg-slate-100 border border-slate-200 h-28 rounded-xl flex items-center justify-center relative overflow-hidden">
                        <div className="text-center p-3">
                          <MapPin className="w-5 h-5 text-red-500 mx-auto mb-1" />
                          <p className="text-xs font-bold text-slate-700">
                            Cobertura total em {currentCity.name} ({currentCity.state})
                          </p>
                          <span className="text-[10px] text-slate-500">
                            Atendimento a bairros centrais e regiões metropolitanas
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                        Dúvidas Frequentes
                      </h4>
                      <div className="space-y-2">
                        <div className="bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 text-[11px]">
                          <p className="font-bold text-slate-800 flex items-center gap-1">
                            <HelpCircle className="w-3.5 h-3.5 text-[#2B6E4F]" />
                            Como é feito o pagamento?
                          </p>
                          <p className="text-slate-500 mt-0.5">
                            Direto com o profissional via Pix ou cartão, sem comissão oculta.
                          </p>
                        </div>
                        <div className="bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 text-[11px]">
                          <p className="font-bold text-slate-800 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#2B6E4F]" />
                            Qual o prazo de retorno?
                          </p>
                          <p className="text-slate-500 mt-0.5">
                            Retorno médio em até 60 minutos pelo WhatsApp.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-[11px] font-mono text-[#0f172a] font-bold uppercase">
                      📋 Preço Estimado em {currentCity.name}:{' '}
                      <span className="text-[#2B6E4F]">{currentCity.price}</span>
                    </p>
                    <Link
                      to={`/${currentCity.state.toLowerCase()}/${selectedCity}/${selectedService}`}
                      className="bg-[#2B6E4F] hover:bg-[#20533c] text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-md transition-all active:scale-95"
                    >
                      🚀 Abrir Página de {currentCity.name}
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900 text-emerald-400 font-mono text-xs p-6 rounded-2xl overflow-x-auto text-left leading-relaxed">
                  <pre>
{`{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "${currentServiceName} em ${currentCity.name}",
  "serviceType": "${currentServiceName}",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Quarto Sala Serviços - ${currentCity.name}",
    "telephone": "+55-22-99846-3958",
    "areaServed": {
      "@type": "City",
      "name": "${currentCity.name}",
      "addressRegion": "${currentCity.state}",
      "addressCountry": "BR"
    }
  },
  "areaServed": "${currentCity.name}, ${currentCity.state}",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "BRL",
    "description": "Tabela de mercado estimada: ${currentCity.price}"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.95",
    "reviewCount": "47"
  }
}`}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Lead Onboarding Section */}
      <section id="cadastro-cliente" className="py-24 bg-[#f8fafc] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2B6E4F] bg-emerald-50 px-3 py-1 rounded-full">
              📋 Solicitação e Cadastro Rápido
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] tracking-tight mt-4">
              Faça seu cadastro agora mesmo
            </h2>
            <p className="text-slate-500 font-medium text-sm sm:text-base mt-2">
              Escolha se deseja solicitar orçamentos para sua residência/condomínio ou se quer se cadastrar como profissional parceiro.
            </p>
          </div>

          <div className="flex justify-center items-center gap-3 max-w-md mx-auto mb-12">
            <button
              type="button"
              onClick={() => setOnboardingTab('cliente')}
              className={`flex-1 py-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all border outline-none cursor-pointer text-center ${
                onboardingTab === 'cliente'
                  ? 'bg-white text-[#2B6E4F] border-[#2B6E4F] shadow-md'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-500 border-slate-200'
              }`}
            >
              📋 Sou Cliente (Contratar)
            </button>
            <button
              type="button"
              onClick={() => setOnboardingTab('profissional')}
              className={`flex-1 py-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all border outline-none cursor-pointer text-center ${
                onboardingTab === 'profissional'
                  ? 'bg-white text-[#2B6E4F] border-[#2B6E4F] shadow-md'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-500 border-slate-200'
              }`}
            >
              👨‍🔧 Sou Profissional (Vender)
            </button>
          </div>

          <div className="max-w-3xl mx-auto bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-lg relative min-h-[500px]">
            {submittedMessage && (
              <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold text-center flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                {submittedMessage}
              </div>
            )}

            {onboardingTab === 'cliente' ? (
              <form onSubmit={handleClientSubmit} className="space-y-6 text-left">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-lg font-extrabold text-[#0f172a]">
                    Encontre especialistas na sua cidade
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Insira seus dados para receber o contato direto de prestadores disponíveis via WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientForm.nome}
                      onChange={(e) => setClientForm({ ...clientForm, nome: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] transition-colors"
                      placeholder="Nome Sobrenome"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      required
                      value={clientForm.email}
                      onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] transition-colors"
                      placeholder="nome@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      WhatsApp com DDD *
                    </label>
                    <input
                      type="tel"
                      required
                      value={clientForm.whatsapp}
                      onChange={(e) => setClientForm({ ...clientForm, whatsapp: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] transition-colors"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      CEP ou Bairro *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientForm.cep}
                      onChange={(e) => setClientForm({ ...clientForm, cep: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] transition-colors"
                      placeholder="Ex: 01310-100 ou Centro"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      Serviço Desejado *
                    </label>
                    <select
                      required
                      value={clientForm.servico}
                      onChange={(e) => setClientForm({ ...clientForm, servico: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 text-xs font-semibold focus:outline-none focus:border-[#2B6E4F] transition-colors cursor-pointer"
                    >
                      <option value="faxineira">🧹 Faxineira Residencial</option>
                      <option value="limpeza-condominio">🏢 Limpeza de Condomínio</option>
                      <option value="limpeza-pos-obra">🏗️ Limpeza Pós-Obra</option>
                      <option value="higienizacao-estofados">🛋️ Higienização de Estofados</option>
                      <option value="cuidador-idosos">👴 Cuidador de Idosos</option>
                      <option value="jardinagem">🌸 Jardinagem Residencial</option>
                      <option value="eletricista">⚡ Eletricista</option>
                      <option value="encanador">🔧 Encanador</option>
                      <option value="pintor">🎨 Pintor</option>
                      <option value="reforma-residencial">🏠 Reforma Residencial</option>
                      <option value="ar-condicionado">❄️ Ar Condicionado</option>
                    </select>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      Data para Execução *
                    </label>
                    <input
                      type="date"
                      required
                      value={clientForm.data}
                      onChange={(e) => setClientForm({ ...clientForm, data: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                    Preferência de Período
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Manhã', 'Tarde', 'Integral'].map((periodo) => (
                      <button
                        key={periodo}
                        type="button"
                        onClick={() => setClientForm({ ...clientForm, periodo })}
                        className={`py-2 px-3 border rounded-xl text-xs font-bold uppercase transition-colors outline-none cursor-pointer text-center ${
                          clientForm.periodo === periodo
                            ? 'bg-[#2B6E4F]/10 border-[#2B6E4F] text-[#2B6E4F]'
                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                        }`}
                      >
                        {periodo === 'Manhã' ? '🌅 Manhã' : periodo === 'Tarde' ? '🌇 Tarde' : '📅 Integral'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                    Descrição da Necessidade (Opcional)
                  </label>
                  <textarea
                    rows={3}
                    value={clientForm.descricao}
                    onChange={(e) => setClientForm({ ...clientForm, descricao: e.target.value })}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] transition-colors resize-none"
                    placeholder="Descreva detalhes como metragem, tipo de reparo ou urgência..."
                  />
                </div>

                <div className="flex items-start gap-2.5 pt-2">
                  <input
                    type="checkbox"
                    id="clientLgpdCheck"
                    required
                    checked={clientForm.lgpd}
                    onChange={(e) => setClientForm({ ...clientForm, lgpd: e.target.checked })}
                    className="mt-1 accent-[#2B6E4F] cursor-pointer"
                  />
                  <label htmlFor="clientLgpdCheck" className="text-[11px] text-slate-400 font-bold select-none cursor-pointer">
                    Aceito os termos da LGPD e autorizo o processamento seguro dos dados para contato comercial do profissional Quarto Sala.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#2B6E4F] hover:bg-[#20533c] text-white font-extrabold text-xs uppercase tracking-wider py-4 rounded-xl shadow-md transition-all active:scale-95 text-center flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  🔍 Encontrar Profissional Agora via WhatsApp
                </button>
              </form>
            ) : (
              <form onSubmit={handleProSubmit} className="space-y-6 text-left">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-lg font-extrabold text-[#0f172a]">
                    Receba pedidos de serviços na sua cidade
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Cadastre-se na Quarto Sala para receber contatos diretos de clientes da sua região sem intermediários.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      Seu Nome ou Empresa *
                    </label>
                    <input
                      type="text"
                      required
                      value={proForm.nome}
                      onChange={(e) => setProForm({ ...proForm, nome: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] transition-colors"
                      placeholder="Ex: João da Silva / Silva Elétrica"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      WhatsApp Comercial *
                    </label>
                    <input
                      type="tel"
                      required
                      value={proForm.whatsapp}
                      onChange={(e) => setProForm({ ...proForm, whatsapp: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] transition-colors"
                      placeholder="(11) 98888-8888"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      Especialidade Principal *
                    </label>
                    <select
                      required
                      value={proForm.categoria}
                      onChange={(e) => setProForm({ ...proForm, categoria: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 text-xs font-semibold focus:outline-none focus:border-[#2B6E4F] cursor-pointer"
                    >
                      <option value="limpeza">🧹 Limpeza e Conservação</option>
                      <option value="manutencao">⚡ Elétrica / Hidráulica / Manutenção</option>
                      <option value="pintura">🎨 Pintura e Reformas</option>
                      <option value="jardinagem">🌿 Jardinagem e Paisagismo</option>
                      <option value="cuidadores">👵 Cuidadores e Saúde</option>
                      <option value="condominios">🏢 Serviços Condominiais</option>
                    </select>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      Cidade / Região de Atuação *
                    </label>
                    <input
                      type="text"
                      required
                      value={proForm.cidade}
                      onChange={(e) => setProForm({ ...proForm, cidade: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] transition-colors"
                      placeholder="Ex: Maricá (RJ) ou São Paulo (SP)"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                    Tempo de Atuação / Experiência
                  </label>
                  <select
                    value={proForm.experiencia}
                    onChange={(e) => setProForm({ ...proForm, experiencia: e.target.value })}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 text-xs font-semibold focus:outline-none focus:border-[#2B6E4F] cursor-pointer"
                  >
                    <option value="menos de 1 ano">Iniciando na profissão (menos de 1 ano)</option>
                    <option value="1 a 3 anos">1 a 3 anos de experiência</option>
                    <option value="3 a 5 anos">3 a 5 anos de experiência</option>
                    <option value="mais de 5 anos">Mais de 5 anos de mercado</option>
                  </select>
                </div>

                <div className="flex items-start gap-2.5 pt-2">
                  <input
                    type="checkbox"
                    id="proLgpdCheck"
                    required
                    checked={proForm.lgpd}
                    onChange={(e) => setProForm({ ...proForm, lgpd: e.target.checked })}
                    className="mt-1 accent-[#2B6E4F] cursor-pointer"
                  />
                  <label htmlFor="proLgpdCheck" className="text-[11px] text-slate-400 font-bold select-none cursor-pointer">
                    Declaro que possuo antecedentes limpos e autorizo o cadastro como prestador verificado.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#2B6E4F] hover:bg-[#20533c] text-white font-extrabold text-xs uppercase tracking-wider py-4 rounded-xl shadow-md transition-all active:scale-95 text-center flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Briefcase className="w-4 h-4" /> Cadastrar como Profissional Parceiro
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Contact Channels Section */}
      <section id="contato" className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2B6E4F] bg-emerald-50 px-3 py-1 rounded-full">
              📞 Central de Atendimento Ágil
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] tracking-tight mt-4">
              Canais de Atendimento Direto
            </h2>
            <p className="text-slate-500 font-medium text-sm sm:text-base mt-2">
              Converse com nossa equipe ou tire dúvidas instantaneamente através dos nossos canais de WhatsApp segmentados ou por e-mail.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200/60 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] bg-emerald-100 text-[#2B6E4F] w-max px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  Canais de Atendimento Segmentado
                </span>
                <h3 className="text-xl font-extrabold text-[#0f172a]">Selecione o Canal Desejado</h3>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">
                  Cada departamento possui atendentes focados e treinados para responder em menos de 15 minutos, evitando filas e burocracia.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { name: 'Atendimento', color: 'bg-emerald-500' },
                  { name: 'Suporte', color: 'bg-blue-500' },
                  { name: 'Parcerias', color: 'bg-amber-500' },
                  { name: 'Condomínios', color: 'bg-purple-500' },
                ].map((chan) => (
                  <button
                    key={chan.name}
                    type="button"
                    onClick={() => setActiveChannel(chan.name)}
                    className={`p-3.5 rounded-xl border font-bold text-left transition-all cursor-pointer outline-none flex flex-col justify-between h-24 ${
                      activeChannel === chan.name
                        ? 'bg-white border-[#2B6E4F] shadow-sm text-[#2B6E4F]'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-sm">💬</span>
                      <span className={`w-2.5 h-2.5 rounded-full ${chan.color} animate-ping`} />
                    </div>
                    <span className="text-[10px] uppercase tracking-wider block mt-2 whitespace-nowrap overflow-hidden text-ellipsis">
                      {chan.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4 shadow-sm relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <span className="text-[9px] bg-slate-100 text-slate-500 font-extrabold py-0.5 px-2 rounded-full uppercase">
                    RESPOSTA RÁPIDA
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="p-3 bg-emerald-50 rounded-full text-xl inline-block text-[#2B6E4F]">📞</span>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm sm:text-base">{activeChannel} - Quarto Sala</h4>
                    <p className="text-xs text-[#2B6E4F] font-bold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> SLA Médio de Resposta: 10 minutos
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
                  Contratação ágil de especialistas, orçamentos personalizados e suporte para clientes e prestadores.
                </p>

                <form onSubmit={handleQuickContact} className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex items-center gap-2 mt-4">
                  <input
                    type="text"
                    required
                    placeholder={`Digite sua mensagem p/ ${activeChannel}...`}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="bg-transparent text-xs text-slate-700 font-semibold focus:outline-none flex-1 pl-2"
                  />
                  <button
                    type="submit"
                    className="bg-[#2B6E4F] hover:bg-[#20533c] text-white p-2.5 rounded-lg transition-colors cursor-pointer"
                    title="Enviar via WhatsApp"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>

                <div className="text-[10px] text-slate-400 font-medium font-mono text-center">
                  Central Telefônica / WhatsApp: +55 (22) 99846-3958 • Segunda a Sábado das 08h às 19h
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 to-[#f1f5f9] border border-slate-200/60 rounded-3xl p-6 sm:p-8 space-y-6 text-left">
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-[#0f172a]">Canal Geral de Atendimento</h3>
                <p className="text-xs text-slate-500 font-semibold">
                  Prefere e-mail comercial? Preencha o formulário rápido abaixo.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href = `mailto:redemarketingblog@gmail.com?subject=Contato via Site Quarto Sala`;
                }}
                className="space-y-4"
              >
                <div className="flex flex-col">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1 pl-1">
                    Assunto Geral *
                  </label>
                  <input
                    type="text"
                    required
                    className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F]"
                    placeholder="Ex: Parceria ou Dúvida sobre Serviços"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1 pl-1">
                    Mensagem ou Dúvida *
                  </label>
                  <textarea
                    rows={4}
                    required
                    className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] resize-none"
                    placeholder="Escreva sua mensagem com detalhes..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-slate-800 hover:bg-slate-900 text-white font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-md transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Mail className="w-4 h-4" /> Enviar Mensagem por E-mail
                </button>
              </form>

              <div className="border-t border-slate-200 pt-5 space-y-3 font-semibold text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="p-1 px-2.5 bg-slate-200 rounded font-bold font-mono">E-mail</span>
                  <a href="mailto:redemarketingblog@gmail.com" className="text-[#2B6E4F] font-bold hover:underline">
                    redemarketingblog@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="p-1 px-2.5 bg-slate-200 rounded font-bold font-mono">Sede</span>
                  <span className="text-slate-500 font-bold">Av. Paulista, 1000 - São Paulo, SP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
