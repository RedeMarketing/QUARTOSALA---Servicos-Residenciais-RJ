import React, { useState } from 'react';
import Hero from '../components/Hero.jsx';
import CategoryGrid from '../components/CategoryGrid.jsx';
import CityLinksGrid from '../components/CityLinksGrid.jsx';
import { Link } from '../utils/navigation.jsx';
import {
  CATEGORIES,
  SERVICES,
  WHATSAPP_NUMBER,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
} from '../data/catalog.js';
import {
  Clock,
  Send,
  Mail,
  CheckCircle2,
  Briefcase,
} from 'lucide-react';

export default function HomePage() {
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
    lgpd: false,
  });

  const [proForm, setProForm] = useState({
    nome: '',
    email: '',
    whatsapp: '',
    cidade: '',
    categoria: 'eletricista',
    experiencia: '3-5 anos',
    lgpd: false,
  });

  const [submittedMessage, setSubmittedMessage] = useState(null);
  const [contactMessage, setContactMessage] = useState('');
  const [activeChannel, setActiveChannel] = useState('Atendimento');

  const handleHeroSearch = (service) => {
    if (service) {
      setClientForm((prev) => ({ ...prev, servico: service }));
    }
  };

  const handleCategorySelectService = (serviceSlug) => {
    setClientForm((prev) => ({ ...prev, servico: serviceSlug }));
  };

  const handleClientSubmit = (e) => {
    e.preventDefault();
    const chosenService = SERVICES.find((s) => s.slug === clientForm.servico) || SERVICES[0];
    const textMsg = encodeURIComponent(
      `Olá! Gostaria de um orçamento para ${chosenService.title} (${clientForm.cep || 'RJ'}).\nNome: ${clientForm.nome}\nWhatsApp: ${clientForm.whatsapp}\nData preferida: ${clientForm.data || 'A combinar'}\nPeríodo: ${clientForm.periodo}\nBairro/CEP: ${clientForm.cep}\nDetalhes: ${clientForm.descricao || 'Padrão'}`
    );
    setSubmittedMessage(
      `Solicitação enviada com sucesso para ${clientForm.nome}! Redirecionando para o WhatsApp do atendimento...`
    );
    setTimeout(() => {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${textMsg}`, '_blank');
    }, 1200);
  };

  const handleProSubmit = (e) => {
    e.preventDefault();
    const chosenProService = SERVICES.find((s) => s.slug === proForm.categoria) || SERVICES[0];
    const textMsg = encodeURIComponent(
      `Olá! Quero me cadastrar como profissional no RJ pela Quarto Sala.\nNome: ${proForm.nome}\nWhatsApp: ${proForm.whatsapp}\nEspecialidade: ${chosenProService.title}\nMunicípio (RJ): ${proForm.cidade}\nExperiência: ${proForm.experiencia}`
    );
    setSubmittedMessage(
      `Cadastro iniciado, ${proForm.nome}! Vamos conectar seu perfil aos clientes do seu município no RJ via WhatsApp.`
    );
    setTimeout(() => {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${textMsg}`, '_blank');
    }, 1200);
  };

  const handleQuickContact = (e) => {
    e.preventDefault();
    const textMsg = encodeURIComponent(
      `[${activeChannel} - RJ] Olá, equipe Quarto Sala! ${contactMessage}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${textMsg}`, '_blank');
  };

  return (
    <>
      <Hero onSearch={handleHeroSearch} />

      <CategoryGrid onSelectService={handleCategorySelectService} />

      <CityLinksGrid />

      {/* Lead Onboarding Section */}
      <section id="cadastro-cliente" className="scroll-mt-24 py-24 bg-[#f8fafc] border-b border-slate-100">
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
                      placeholder="Seu WhatsApp"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      Bairro ou CEP no RJ *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientForm.cep}
                      onChange={(e) => setClientForm({ ...clientForm, cep: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] transition-colors"
                      placeholder="Seu bairro ou CEP no RJ"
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
                      placeholder="Seu WhatsApp"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      Serviço / Especialidade Principal *
                    </label>
                    <select
                      required
                      value={proForm.categoria}
                      onChange={(e) => setProForm({ ...proForm, categoria: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 text-xs font-semibold focus:outline-none focus:border-[#2B6E4F] cursor-pointer"
                    >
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

                  <div className="flex flex-col">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">
                      Município / Região no RJ *
                    </label>
                    <input
                      type="text"
                      required
                      value={proForm.cidade}
                      onChange={(e) => setProForm({ ...proForm, cidade: e.target.value })}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] transition-colors"
                      placeholder="Seu município no RJ"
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
      <section id="contato" className="scroll-mt-24 py-24 bg-white border-b border-slate-100">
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
                  Central Telefônica / WhatsApp RJ: +55 {WHATSAPP_DISPLAY} • Segunda a Sábado das 08h às 19h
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
                  window.location.href = `mailto:${CONTACT_EMAIL}?subject=Contato via Site Quarto Sala RJ`;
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
                    placeholder="Ex: Parceria ou Dúvida sobre Serviços no RJ"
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
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#2B6E4F] font-bold hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="p-1 px-2.5 bg-slate-200 rounded font-bold font-mono">Cobertura</span>
                  <span className="text-slate-500 font-bold">Estado do Rio de Janeiro (Todos os 92 municípios)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
