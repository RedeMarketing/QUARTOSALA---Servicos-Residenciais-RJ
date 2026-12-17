import React, { useState, useEffect } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { SERVICES, WHATSAPP_NUMBER } from '../data/catalog.js';

export default function WhatsAppQuoteBox({
  defaultServiceSlug = 'faxineira',
  defaultCityLabel = '',
  heading = 'Solicite um Orçamento Direto via WhatsApp',
  subheading = 'Preencha seus dados abaixo para falar diretamente com profissionais disponíveis na sua região, sem comissão.',
}) {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [cidade, setCidade] = useState(defaultCityLabel);
  const [servicoSlug, setServicoSlug] = useState(defaultServiceSlug);
  const [detalhes, setDetalhes] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setCidade(defaultCityLabel);
  }, [defaultCityLabel]);

  useEffect(() => {
    setServicoSlug(defaultServiceSlug);
  }, [defaultServiceSlug]);

  const selectedService = SERVICES.find((s) => s.slug === servicoSlug) || SERVICES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Olá! Gostaria de um orçamento para ${selectedService.title}${
        cidade ? ` em ${cidade}` : ''
      }.\nNome: ${nome}\nWhatsApp: ${whatsapp}\nDetalhes: ${detalhes || 'Solicitação via página do serviço'}`
    );
    setSent(true);
    setTimeout(() => {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
    }, 600);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-lg">
      <div className="border-b border-slate-100 pb-4 mb-5">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#2B6E4F] bg-emerald-50 px-2.5 py-1 rounded-full">
          Orçamento 100% Grátis
        </span>
        <h3 className="text-xl font-extrabold text-[#0f172a] mt-2">{heading}</h3>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{subheading}</p>
      </div>

      {sent && (
        <div className="mb-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          Abrindo conversa direta no WhatsApp para {selectedService.title}...
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1 block">
            Seu Nome *
          </label>
          <input
            type="text"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome completo"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1 block">
              WhatsApp com DDD *
            </label>
            <input
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Seu WhatsApp"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F]"
            />
          </div>
          <div>
            <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1 block">
              Município / Bairro (RJ) *
            </label>
            <input
              type="text"
              required
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              placeholder="Seu município (RJ)"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F]"
            />
          </div>
        </div>

        <div>
          <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1 block">
            Tipo de Serviço *
          </label>
          <select
            value={servicoSlug}
            onChange={(e) => setServicoSlug(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] cursor-pointer"
          >
            {SERVICES.map((srv) => (
              <option key={srv.slug} value={srv.slug}>
                {srv.icon} {srv.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1 block">
            Detalhes do Pedido (Opcional)
          </label>
          <textarea
            rows={3}
            value={detalhes}
            onChange={(e) => setDetalhes(e.target.value)}
            placeholder="Descreva o que precisa, data desejada ou urgência..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#2B6E4F] resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#2B6E4F] hover:bg-[#20533c] text-white font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" /> Receber Orçamento no WhatsApp
        </button>
      </form>
    </div>
  );
}
