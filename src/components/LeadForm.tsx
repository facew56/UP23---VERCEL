import { useState } from "react";
import { z } from "zod";
import { ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import { submitLead } from "@/lib/leads.functions";
import { useServerFn } from "@tanstack/react-start";

const schema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(100),
  whatsapp: z.string().trim().min(10, "WhatsApp inválido").max(20),
  business: z.string().trim().min(2, "Informe seu negócio").max(120),
  revenue: z.string().min(1, "Selecione uma faixa"),
  goal: z.string().trim().max(500).optional().or(z.literal("")),
});

const WHATSAPP_NUMBER = "5535984139859";

export function LeadForm() {
  const [form, setForm] = useState({ name: "", whatsapp: "", business: "", revenue: "", goal: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const send = useServerFn(submitLead);

  const onChange = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await send({ data: parsed.data }).catch(() => null);
    } finally {
      const msg = encodeURIComponent(
        `Olá UP23! Quero escalar meu negócio com tráfego pago.\n\n` +
        `Nome: ${parsed.data.name}\n` +
        `WhatsApp: ${parsed.data.whatsapp}\n` +
        `Negócio: ${parsed.data.business}\n` +
        `Faturamento: ${parsed.data.revenue}\n` +
        (parsed.data.goal ? `Objetivo: ${parsed.data.goal}\n` : "")
      );
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
      setSuccess(true);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-white/10 bg-black p-10 text-center text-white">
        <CheckCircle2 className="mx-auto h-14 w-14 text-white" />
        <h3 className="text-display text-3xl mt-6">Solicitação enviada</h3>
        <p className="mt-3 text-white/60">
          Abrimos uma conversa no WhatsApp. Em instantes nosso time entra em contato.
        </p>
      </div>
    );
  }

  const field = "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition";

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-black p-6 sm:p-8 space-y-4 text-white">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/50">
        <span className="h-px w-8 bg-white/30" />
        DIAGNÓSTICO ESTRATÉGICO
      </div>
      <h3 className="text-display text-3xl sm:text-4xl leading-none text-white">Mais visibilidade e vendas?</h3>

      <div className="grid sm:grid-cols-2 gap-3 pt-2">
        <div>
          <input className={field} placeholder="Seu nome" value={form.name} onChange={(e) => onChange("name", e.target.value)} />
          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <input className={field} placeholder="WhatsApp com DDD" value={form.whatsapp} onChange={(e) => onChange("whatsapp", e.target.value)} />
          {errors.whatsapp && <p className="text-red-400 text-xs mt-1">{errors.whatsapp}</p>}
        </div>
      </div>

      <div>
        <input className={field} placeholder="Nome do seu negócio / nicho" value={form.business} onChange={(e) => onChange("business", e.target.value)} />
        {errors.business && <p className="text-red-400 text-xs mt-1">{errors.business}</p>}
      </div>

      <div>
        <select className={`${field} appearance-none`} value={form.revenue} onChange={(e) => onChange("revenue", e.target.value)}>
          <option value="" className="bg-black text-white">Faturamento mensal atual</option>
          <option className="bg-black text-white">Até R$ 10 mil</option>
          <option className="bg-black text-white">R$ 10 mil – R$ 30 mil</option>
          <option className="bg-black text-white">R$ 30 mil – R$ 100 mil</option>
          <option className="bg-black text-white">R$ 100 mil – R$ 500 mil</option>
          <option className="bg-black text-white">Acima de R$ 500 mil</option>
        </select>
        {errors.revenue && <p className="text-red-400 text-xs mt-1">{errors.revenue}</p>}
      </div>

      <div>
        <textarea rows={3} className={field} placeholder="O que você quer alcançar? (opcional)" value={form.goal} onChange={(e) => onChange("goal", e.target.value)} />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="group w-full inline-flex items-center justify-center gap-3 bg-white text-black font-medium tracking-tight rounded-lg px-6 py-4 hover:bg-white/90 transition disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
          <>
            Quero escalar meu negócio agora
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
      <p className="text-[11px] text-white/40 text-center">
        Seus dados são protegidos. Resposta em até 24h úteis.
      </p>
    </form>
  );
}
