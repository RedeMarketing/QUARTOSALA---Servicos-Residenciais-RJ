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
    <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-sm">
      <div className="border-b border-stone-200/80 pb-4 mb-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F5E3B]">
          Orçamento 100% Grátis · Sem Comissão
        </p>
        <h3 className="font-display text-xl font-extrabold text-[#0F172A] mt-1.5">{heading}</h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{subheading}</p>
      </div>

      {sent && (
        <div className="mb-4 p-3.5 rounded-2xl bg-[#EFF6F1] border border-[#1F5E3B]/30 text-[#1F5E3B] text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          Abrindo conversa direta no WhatsApp para {selectedService.title}...
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 block">
            Seu Nome *
          </label>
          <input
            type="text"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome completo"
            className="w-full bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-2.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 block">
              WhatsApp com DDD *
            </label>
            <input
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Seu WhatsApp"
              className="w-full bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-2.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 block">
              Município / Bairro (RJ) *
            </label>
            <input
              type="text"
              required
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              placeholder="Seu município (RJ)"
              className="w-full bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-2.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 block">
            Tipo de Serviço *
          </label>
          <select
            value={servicoSlug}
            onChange={(e) => setServicoSlug(e.target.value)}
            className="w-full bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-2.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white cursor-pointer transition-colors"
          >
            {SERVICES.map((srv) => (
              <option key={srv.slug} value={srv.slug}>
                {srv.icon} {srv.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 block">
            Detalhes do Pedido (Opcional)
          </label>
          <textarea
            rows={3}
            value={detalhes}
            onChange={(e) => setDetalhes(e.target.value)}
            placeholder="Descreva o que precisa, data desejada ou urgência..."
            className="w-full bg-[#FAF9F5] border border-stone-200 rounded-xl px-4 py-2.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1F5E3B] focus:bg-white resize-none transition-colors"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#1F5E3B] hover:bg-[#17492E] text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" /> Receber Orçamento no WhatsApp
        </button>
      </form>
    </div>
  );
}
