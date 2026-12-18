import React, { useState } from 'react';
import Hero from '../components/Hero.jsx';
import CategoryGrid from '../components/CategoryGrid.jsx';
import CityLinksGrid from '../components/CityLinksGrid.jsx';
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
  MessageCircle,
  Search,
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
      <section id="cadastro-cliente" className="scroll-mt-24 py-16 sm:py-24 bg-[#FAF9F5] border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1F5E3B]">
              Solicitação e Cadastro Rápido · RJ
            </p>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight mt-2.5">
              Faça seu cadastro agora mesmo
            </h2>
            <p className="text-slate-600 font-medium text-sm sm:text-base mt-3">
              Escolha se deseja solicitar orçamentos para sua residência/condomínio ou se quer se cadastrar como profissional parceiro.
            </p>
          </div>

          <div className="flex justify-center items-center gap-3 max-w-md mx-auto mb-10">
            <button
              type="button"
              onClick={() => setOnboardingTab('cliente')}
              className={`flex-1 py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border outline-none cursor-pointer text-center ${
                onboardingTab === 'cliente'
                  ? 'bg-[#1F5E3B] text-white border-[#1F5E3B] shadow-xs'
                  : 'bg-white hover:bg-[#EFF6F1] text-[#0F172A] border-stone-200'
              }`}
            >
              Sou Cliente (Contratar)
            </button>
            <button
              type="button"
              onClick={() => setOnboardingTab('profissional')}
              className={`flex-1 py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border outline-none cursor-pointer text-center ${
                onboardingTab === 'profissional'
                  ? 'bg-[#1F5E3B] text-white border-[#1F5E3B] shadow-xs'
                  : 'bg-white hover:bg-[#EFF6F1] text-[#0F172A] border-stone-200'
              }`}
            >
              Sou Profissional (Vender)
            </button>
          </div>

          <div className="max-w-3xl mx-auto bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-10 shadow-sm relative min-h-[480px]">
            {submittedMessage && (
              <div className="mb-6 p-4 bg-[#EFF6F1] border border-[#1F5E3B]/30 text-[#1F5E3B] rounded-2xl text-xs font-bold text-center flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {submittedMessage}
              </div>
            )}

            {onboardingTab === 'cliente' ? (
              <form onSubmit={handleClientSubmit} className="space-y-5 text-left">
                <div className="border-b border-stone-200/80 pb-4">
                  <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                    Encontre especialistas na sua cidade
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Insira seus dados para receber o contato direto de prestadores disponíveis via WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientForm.nome}
                      onChange={(e) => setClientForm({ ...clientForm, nome: e.target.value })}
                      className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
                      placeholder="Nome Sobrenome"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      required
                      value={clientForm.email}
                      onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                      className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
                      placeholder="nome@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                      WhatsApp com DDD *
                    </label>
                    <input
                      type="tel"
                      required
                      value={clientForm.whatsapp}
                      onChange={(e) => setClientForm({ ...clientForm, whatsapp: e.target.value })}
                      className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
                      placeholder="Seu WhatsApp"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                      Bairro ou CEP no RJ *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientForm.cep}
                      onChange={(e) => setClientForm({ ...clientForm, cep: e.target.value })}
                      className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
                      placeholder="Seu bairro ou CEP no RJ"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                      Serviço Desejado *
                    </label>
                    <select
                      required
                      value={clientForm.servico}
                      onChange={(e) => setClientForm({ ...clientForm, servico: e.target.value })}
                      className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-[#0F172A] text-sm font-medium focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors cursor-pointer"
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
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                      Data para Execução *
                    </label>
                    <input
                      type="date"
                      required
                      value={clientForm.data}
                      onChange={(e) => setClientForm({ ...clientForm, data: e.target.value })}
                      className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                    Preferência de Período
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Manhã', 'Tarde', 'Integral'].map((periodo) => (
                      <button
                        key={periodo}
                        type="button"
                        onClick={() => setClientForm({ ...clientForm, periodo })}
                        className={`py-2.5 px-3 border rounded-xl text-xs font-bold uppercase transition-colors outline-none cursor-pointer text-center ${
                          clientForm.periodo === periodo
                            ? 'bg-[#EFF6F1] border-[#1F5E3B] text-[#1F5E3B]'
                            : 'bg-[#FAF9F5] border-stone-200 text-slate-600 hover:bg-stone-100'
                        }`}
                      >
                        {periodo}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                    Descrição da Necessidade (Opcional)
                  </label>
                  <textarea
                    rows={3}
                    value={clientForm.descricao}
                    onChange={(e) => setClientForm({ ...clientForm, descricao: e.target.value })}
                    className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors resize-none"
                    placeholder="Descreva detalhes como metragem, tipo de reparo ou urgência..."
                  />
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="clientLgpdCheck"
                    required
                    checked={clientForm.lgpd}
                    onChange={(e) => setClientForm({ ...clientForm, lgpd: e.target.checked })}
                    className="mt-1 accent-[#1F5E3B] cursor-pointer"
                  />
                  <label htmlFor="clientLgpdCheck" className="text-xs text-slate-500 font-medium select-none cursor-pointer">
                    Aceito os termos da LGPD e autorizo o processamento seguro dos dados para contato comercial do profissional Quarto Sala.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1F5E3B] hover:bg-[#17492E] text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl transition-colors text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Search className="w-4 h-4" /> Encontrar Profissional Agora via WhatsApp
                </button>
              </form>
            ) : (
              <form onSubmit={handleProSubmit} className="space-y-5 text-left">
                <div className="border-b border-stone-200/80 pb-4">
                  <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                    Receba pedidos de serviços na sua cidade
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Cadastre-se na Quarto Sala para receber contatos diretos de clientes da sua região sem intermediários.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                      Seu Nome ou Empresa *
                    </label>
                    <input
                      type="text"
                      required
                      value={proForm.nome}
                      onChange={(e) => setProForm({ ...proForm, nome: e.target.value })}
                      className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
                      placeholder="Ex: João da Silva / Silva Elétrica"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                      WhatsApp Comercial *
                    </label>
                    <input
                      type="tel"
                      required
                      value={proForm.whatsapp}
                      onChange={(e) => setProForm({ ...proForm, whatsapp: e.target.value })}
                      className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
                      placeholder="Seu WhatsApp"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                      Serviço / Especialidade Principal *
                    </label>
                    <select
                      required
                      value={proForm.categoria}
                      onChange={(e) => setProForm({ ...proForm, categoria: e.target.value })}
                      className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-[#0F172A] text-sm font-medium focus:outline-none focus:border-[#1F5E3B] focus:bg-white cursor-pointer"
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
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                      Município / Região no RJ *
                    </label>
                    <input
                      type="text"
                      required
                      value={proForm.cidade}
                      onChange={(e) => setProForm({ ...proForm, cidade: e.target.value })}
                      className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
                      placeholder="Seu município no RJ"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 pl-0.5">
                    Tempo de Atuação / Experiência
                  </label>
                  <select
                    value={proForm.experiencia}
                    onChange={(e) => setProForm({ ...proForm, experiencia: e.target.value })}
                    className="bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-3 text-[#0F172A] text-sm font-medium focus:outline-none focus:border-[#1F5E3B] focus:bg-white cursor-pointer"
                  >
                    <option value="menos de 1 ano">Iniciando na profissão (menos de 1 ano)</option>
                    <option value="1 a 3 anos">1 a 3 anos de experiência</option>
                    <option value="3 a 5 anos">3 a 5 anos de experiência</option>
                    <option value="mais de 5 anos">Mais de 5 anos de mercado</option>
                  </select>
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="proLgpdCheck"
                    required
                    checked={proForm.lgpd}
                    onChange={(e) => setProForm({ ...proForm, lgpd: e.target.checked })}
                    className="mt-1 accent-[#1F5E3B] cursor-pointer"
                  />
                  <label htmlFor="proLgpdCheck" className="text-xs text-slate-500 font-medium select-none cursor-pointer">
                    Declaro que possuo antecedentes limpos e autorizo o cadastro como prestador verificado.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1F5E3B] hover:bg-[#17492E] text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl transition-colors text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Briefcase className="w-4 h-4" /> Cadastrar como Profissional Parceiro
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Contact Channels Section */}
      <section id="contato" className="scroll-mt-24 py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1F5E3B]">
              Central de Atendimento Ágil
            </p>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight mt-2.5">
              Canais de Atendimento Direto
            </h2>
            <p className="text-slate-600 font-medium text-sm sm:text-base mt-3">
              Converse com nossa equipe ou tire dúvidas instantaneamente através dos nossos canais de WhatsApp segmentados ou por e-mail.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-[#FAF9F5] border border-stone-200/80 rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
                  Canais Segmentados
                </p>
                <h3 className="font-display text-xl font-extrabold text-[#0F172A] mt-1">
                  Selecione o Canal Desejado
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Atendimento direto para clientes, suporte, parcerias comerciais, anfitriões Airbnb e condomínios no RJ.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {['Atendimento', 'Suporte', 'Parcerias', 'Condomínios'].map((chan) => (
                  <button
                    key={chan}
                    type="button"
                    onClick={() => setActiveChannel(chan)}
                    className={`p-3.5 rounded-xl border font-bold text-left transition-all cursor-pointer outline-none flex flex-col justify-between h-20 ${
                      activeChannel === chan
                        ? 'bg-[#1F5E3B] border-[#1F5E3B] text-white shadow-xs'
                        : 'bg-white border-stone-200 text-[#0F172A] hover:border-[#1F5E3B]/40'
                    }`}
                  >
                    <MessageCircle
                      className={`w-4 h-4 ${
                        activeChannel === chan ? 'text-emerald-200' : 'text-[#1F5E3B]'
                      }`}
                    />
                    <span className="text-xs tracking-wide block whitespace-nowrap overflow-hidden text-ellipsis">
                      {chan}
                    </span>
                  </button>
                ))}
              </div>

              <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-display font-extrabold text-[#0F172A] text-base">
                      {activeChannel} — Quarto Sala
                    </h4>
                    <p className="text-xs text-[#1F5E3B] font-semibold flex items-center gap-1.5 mt-1">
                      <Clock className="w-3.5 h-3.5" /> Retorno ágil via WhatsApp no RJ
                    </p>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Direto
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Contratação ágil de especialistas, orçamentos personalizados e suporte para clientes e prestadores.
                </p>

                <form
                  onSubmit={handleQuickContact}
                  className="bg-[#FAF9F5] rounded-xl p-2 border border-stone-200 flex items-center gap-2"
                >
                  <input
                    type="text"
                    required
                    placeholder={`Digite sua mensagem p/ ${activeChannel}...`}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="bg-transparent text-xs sm:text-sm text-[#0F172A] font-medium focus:outline-none flex-1 pl-2.5"
                  />
                  <button
                    type="submit"
                    className="bg-[#1F5E3B] hover:bg-[#17492E] text-white p-2.5 rounded-lg transition-colors cursor-pointer"
                    title="Enviar via WhatsApp"
                    aria-label="Enviar mensagem via WhatsApp"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

                <div className="text-xs text-slate-500 text-center">
                  WhatsApp RJ: +55 {WHATSAPP_DISPLAY} · Segunda a Sábado das 08h às 19h
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FAF9F5] border border-stone-200/80 rounded-3xl p-6 sm:p-8 space-y-5 text-left">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                  Canal Geral de Atendimento
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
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
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 pl-0.5">
                    Assunto Geral *
                  </label>
                  <input
                    type="text"
                    required
                    className="bg-white border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B]"
                    placeholder="Ex: Parceria ou Dúvida sobre Serviços no RJ"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 pl-0.5">
                    Mensagem ou Dúvida *
                  </label>
                  <textarea
                    rows={4}
                    required
                    className="bg-white border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] resize-none"
                    placeholder="Escreva sua mensagem com detalhes..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-colors text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Mail className="w-4 h-4" /> Enviar Mensagem por E-mail
                </button>
              </form>

              <div className="border-t border-stone-200/80 pt-4 space-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[11px]">E-mail</span>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#1F5E3B] font-bold hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[11px]">Cobertura</span>
                  <span className="text-[#0F172A] font-semibold text-right">
                    Todos os 92 municípios do RJ
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
