import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight, ArrowUpRight, Target, LineChart, Megaphone, Search, MapPin,
  Zap, Shield, Clock, TrendingUp, CheckCircle2, AlertTriangle, Compass,
  Layout, Rocket, BarChart3,
} from "lucide-react";
import logoWhite from "@/assets/logo-white.png";
import logoBlack from "@/assets/logo-black.png";
import heroBg from "@/assets/hero-bg.jpg";
import { LeadForm } from "@/components/LeadForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UP23 Company — Visibilidade e Vendas para o seu Negócio. Vamos lá?" },
      { name: "description", content: "Assessoria de Marketing especializada em Estratégia Digital, Tráfego Pago e Landing Pages. Visibilidade e Vendas para o seu Negócio. Vamos lá?" },
      { property: "og:title", content: "UP23 Company — Visibilidade e Vendas para o seu Negócio. Vamos lá?" },
      { property: "og:description", content: "Ecossistema completo de crescimento digital: estratégia digital, tráfego pago e autoridade." },
      { property: "og:image", content: heroBg },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@300;400;500;600;700&display=swap" },
    ],
  }),
  component: Landing,
});

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] opacity-70">
      <span className="h-px w-10 bg-current opacity-60" />
      {children}
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/60 border-b hairline">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <img src={logoWhite} alt="UP23 Company" className="h-7 w-auto" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground hidden sm:inline">COMPANY\n</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#solucao" className="hover:text-foreground transition">Posicionamento</a>
          <a href="#solucoes" className="hover:text-foreground transition">Soluções</a>
          <a href="#processo" className="hover:text-foreground transition">Processo</a>
          <a href="#sobre" className="hover:text-foreground transition">Sobre</a>
        </nav>
        <a href="#contato" className="inline-flex items-center gap-2 bg-foreground text-background text-sm font-medium px-4 py-2 rounded-md hover:bg-foreground/90 transition">
          Mais visibilidade e vendas?
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen pt-24 pb-16 overflow-hidden grain">
      <img src={heroBg} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-40 gradient-fade-y" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background" />
      <div className="absolute -right-20 top-20 w-[600px] opacity-[0.07] pointer-events-none">
        <img src={logoWhite} alt="" className="w-full bolt-glow animate-flicker" />
      </div>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 flex flex-col justify-center items-center min-h-[80vh] text-center">
        <div className="space-y-8 max-w-4xl">
          <Eyebrow>ASSESSORIA DE PERFORMANCE DIGITAL</Eyebrow>
          <h1 className="text-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.92]">
            Visibilidade e Vendas para o seu Negócio. Vamos lá?
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A <strong className="text-foreground font-medium">UP23 Company</strong> é uma assessoria de marketing especializada em crescimento empresarial — unindo <span className="text-foreground">ESTRATÉGIA DIGITAL</span>, <span className="text-foreground">TRÁFEGO PAGO</span> e <span className="text-foreground">LANDING PAGES</span> em um único ecossistema de performance.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#contato" className="group inline-flex items-center gap-3 bg-foreground text-background font-medium tracking-tight rounded-lg px-6 py-4 hover:bg-foreground/90 transition">
              Quero escalar meu negócio agora
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a href="#solucoes" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition">
              Nossas soluções <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t hairline max-w-xl mx-auto">
            {[
              { k: "Posicionamento", v: "CONEXÃO" },
              { k: "Visibilidade e Vendas", v: "CAPTAÇÃO" },
              { k: "Autoridade", v: "CONVERSÃO" },
            ].map((s) => (
              <div key={s.k}>
                <div className="text-display text-2xl">{s.v}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">{s.k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["ESTRATÉGIA DIGITAL", "TRÁFEGO PAGO", "LANDING PAGES", "Meta Ads e Google Ads", "Google Meu Negócio e +Plataformas", "Performance", "Autoridade", "Escala"];
  return (
    <div className="section-light border-y hairline py-6 overflow-hidden">
      <div className="flex gap-12 animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((w, i) => (
          <span key={i} className="text-display text-2xl opacity-60 flex items-center gap-12">
            {w} <span className="text-foreground opacity-100">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Problem() {
  const pains = [
    "Você investe em marketing, mas não sabe se está tendo retorno real",
    "Depende apenas de indicação ou redes sociais orgânicas",
    "Falta previsibilidade de vendas no fim do mês",
    "Já tentou anúncios, mas sem estratégia e sem páginas que convertem",
    "Não tem clareza do que realmente gera crescimento",
  ];
  return (
    <section className="py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Eyebrow>Dor do mercado</Eyebrow>
            <h2 className="text-display text-5xl sm:text-6xl leading-[0.95] mt-6">
              Marketing sem estratégia é só <em className="font-light">despesa</em>.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-1">
            {pains.map((p, i) => (
              <div key={i} className="flex items-start gap-5 py-5 border-b hairline group">
                <AlertTriangle className="h-5 w-5 mt-0.5 text-muted-foreground group-hover:text-foreground transition shrink-0" />
                <p className="text-lg text-foreground/85">{p}</p>
              </div>
            ))}
            <p className="text-display text-3xl mt-10 leading-tight">
              Sem ecossistema, anúncio vira gasto.<br />
              <span className="text-muted-foreground">Com estratégia digital e tráfego pago,</span> vira escala.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section id="solucao" className="section-light py-28 px-5 sm:px-8 border-t hairline relative overflow-hidden">
      <div className="absolute -left-20 -bottom-20 w-[500px] opacity-[0.04] pointer-events-none">
        <img src={logoBlack} alt="" className="w-full" />
      </div>
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <Eyebrow>Posicionamento UP23</Eyebrow>
          <h2 className="text-display text-5xl sm:text-6xl leading-[0.95] mt-6">
            Não fazemos só anúncios.<br />
            <span className="opacity-60">Somos um ecossistema</span><br />de crescimento digital!
          </h2>
          <p className="text-lg opacity-70 mt-8 max-w-2xl mx-auto leading-relaxed">
            Unimos <strong>estratégia digital</strong>, <strong>tráfego pago</strong> e <strong>landing pages de alta conversão</strong> para gerar visibilidade e vendas, oportunidades e vendas para o seu negócio.
          </p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      tag: "01",
      code: "ESTRATÉGIA DIGITAL",
      icon: Compass,
      t: "Antes de investir em anúncios, criamos um plano estratégico para posicionar sua empresa, identificar oportunidades de crescimento e definir os melhores caminhos para atrair clientes.",
      points: ["Planejamento Estratégico", "Posicionamento Digital", " Análise de Mercado e Público Alvo", "Estrutura de Crescimento"],
    },
    {
      tag: "02",
      code: "TRÁFEGO PAGO",
      icon: Megaphone,
      t: "Criamos, gerenciamos e otimizamos campanhas de anúncios para conectar sua empresa às pessoas certas no momento certo.",
      points: ["Meta Ads e Google Ads", "Google Meu Negócio e +Plataformas", "Geração de Leads - Método 3C", "Otimização Contínua", "Escala de Resultados"],
    },
    {
      tag: "03",
      code: "LANDING PAGES",
      icon: Layout,
      t: "Desenvolvemos páginas de alta conversão focadas em transformar visitantes em oportunidades reais de negócio.",
      points: ["Estrutura Estratégica", "Copywriting Personalizado", "Design Responsivo", "Foco em Conversão", "Integração com WhatsApp e Formulários"],
    },
  ];
  return (
    <section id="solucoes" className="py-28 px-5 sm:px-8 border-t hairline">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <Eyebrow>Nossas Soluções</Eyebrow>
            <h2 className="text-display text-5xl sm:text-6xl leading-[0.95] mt-6 max-w-3xl">
              Três pilares. Um <em className="font-light">ecossistema</em> de crescimento.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
            Estratégia digital, tráfego pago e autoridade integrados em uma única operação de performance.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mt-16">
          {services.map((s) => (
            <div key={s.tag} className="border hairline rounded-2xl p-8 bg-card/40 hover:bg-card transition flex flex-col group relative overflow-hidden">
              <div className="absolute -right-10 -top-10 opacity-[0.04] group-hover:opacity-[0.08] transition">
                <s.icon className="h-40 w-40" />
              </div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-muted-foreground relative">
                <span>/{s.tag}</span>
                <span>UP23</span>
              </div>
              <s.icon className="h-7 w-7 mt-8 relative" />
              <h3 className="text-display text-3xl mt-6 relative">{s.code}</h3>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed relative">{s.t}</p>
              <ul className="mt-8 space-y-3 border-t hairline pt-6 relative">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-foreground/70 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { t: "Diagnóstico", d: "Análise do negócio, mercado, concorrência e oportunidades." },
    { t: "Estratégia", d: "Plano estratégico de posicionamento e crescimento sob medida." },
    { t: "Construção", d: "Criação e Otimização de Estrutura e Campanhas de Anúncios" },
    { t: "Otimização", d: "Acompanhamento e otimização contínua focada em performance." },
    { t: "Escala", d: "Escala de investimento e expansão com base em resultados reais." },
  ];
  return (
    <section id="processo" className="section-light py-28 px-5 sm:px-8 border-t hairline">
      <div className="max-w-6xl mx-auto">
        <Eyebrow>Como funciona</Eyebrow>
        <h2 className="text-display text-5xl sm:text-6xl leading-[0.95] mt-6 max-w-3xl">
          Um processo claro - Passo a Passo para o seu resultado.
        </h2>

        <div className="mt-16 space-y-px bg-border/40 border hairline rounded-2xl overflow-hidden">
          {steps.map((s, i) => (
            <div key={i} className="bg-background hover:bg-card transition grid grid-cols-12 items-center gap-6 px-6 sm:px-10 py-8 group">
              <div className="col-span-2 sm:col-span-1 text-display text-4xl opacity-50 group-hover:opacity-100 transition">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="col-span-10 sm:col-span-4">
                <h3 className="text-display text-2xl">{s.t}</h3>
              </div>
              <div className="col-span-12 sm:col-span-6 opacity-70">{s.d}</div>
              <ArrowUpRight className="hidden sm:block col-span-1 h-5 w-5 opacity-50 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Differentials() {
  const items = [
    { icon: Compass, t: "+ 50 empresas atendidas", d: "Não é só teoria. É prática de quem vive isso." },
    { icon: TrendingUp, t: "+ 25 MI de anúncios visualizados", d: "Visibilidade certa que o seu Negócio precisa." },
    { icon: Layout, t: "+ 25K Leads Gerados", d: "Mais potenciais clientes indo até você." },
    { icon: MapPin, t: "Empresas de Todo Brasil", d: "MG, SP, RJ, SC e more." },
    { icon: BarChart3, t: "+ de R$10.000.000,00 em Vendas", d: "Escala de Faturamento para quem confia na nossa metodologia." },
    { icon: Rocket, t: "Cases Reais", d: "Cases como 300K - 500K gerados em 30 dias para um de nossos parceiros (Comprovado)." },
  ];
  return (
    <section className="py-28 px-5 sm:px-8 border-t hairline">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <Eyebrow>Diferenciais</Eyebrow>
            <h2 className="text-display text-5xl sm:text-6xl leading-[0.95] mt-6 max-w-2xl">
              Porque a UP23 funciona? Confira alguns números.
            </h2>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {items.map((it, i) => (
            <div key={i} className="border hairline rounded-xl p-6 bg-card/40 hover:border-foreground/30 transition">
              <it.icon className="h-6 w-6" />
              <h3 className="text-display text-2xl mt-6">{it.t}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{it.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Proof() {
  return (
    <section className="section-light py-28 px-5 sm:px-8 border-t hairline">
      <div className="max-w-5xl mx-auto text-center">
        <Eyebrow>- ESCOLHA INVESTIR DA MANEIRA CORRETA.</Eyebrow>
        <blockquote className="text-display text-4xl sm:text-6xl leading-[0.95] mt-8">
          “Crescimento consistente nasce na sua desição de ter um ecossista digital que a UP23 Company te entrega.”
        </blockquote>
        <div className="grid sm:grid-cols-3 gap-6 mt-20">
          {[
            { k: "ESTRATÉGIA DIGITAL", v: "Posicionamento" },
            { k: "TRÁFEGO PAGO", v: "Visibilidade e Vendas" },
            { k: "LANDING PAGES", v: "Autoridade" },
          ].map((b) => (
            <div key={b.k} className="border hairline rounded-2xl p-8 bg-background">
              <div className="text-[10px] uppercase tracking-[0.25em] opacity-60">{b.k}</div>
              <div className="text-display text-3xl mt-3">{b.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const values = ["Lealdade", "Organização", "Produtividade", "Pontualidade", "Excelência"];
  return (
    <section id="sobre" className="py-28 px-5 sm:px-8 border-t hairline">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Eyebrow>Sobre a UP23 Company</Eyebrow>
          <h2 className="text-display text-5xl sm:text-6xl leading-[0.95] mt-6">
            O <em className="font-light">upgrade</em> que sua empresa precisa.
          </h2>
          <img src={logoWhite} alt="UP23" className="w-40 mt-12 bolt-glow" />
        </div>
        <div className="lg:col-span-7 space-y-10">
          <p className="text-xl text-muted-foreground leading-relaxed">
            A UP23 Company é uma <span className="text-foreground">assessoria de marketing</span> especializada em Visibilidade e Vendas para o seu Negócio. Atuamos como o <span className="text-foreground">upgrade necessário</span> para empresas que querem crescer com estratégia digital, performance e previsibilidade.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="border hairline rounded-xl p-6 bg-card/40">
              <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Missão</div>
              <p className="mt-3 text-sm leading-relaxed">Ser o UPGRADE necessário para empresas crescerem e venderem mais na e pela internet.</p>
            </div>
            <div className="border hairline rounded-xl p-6 bg-card/40">
              <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Visão</div>
              <p className="mt-3 text-sm leading-relaxed">Ser referência nacional em crescimento digital para Pequenas, Médias e Grandes empresas.</p>
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">Valores</div>
            <div className="flex flex-wrap gap-2">
              {values.map((v) => (
                <span key={v} className="border hairline rounded-full px-4 py-2 text-sm bg-card/40">{v}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="contato" className="section-light relative py-32 px-5 sm:px-8 border-t hairline overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex items-center justify-center">
        <img src={logoBlack} alt="" className="w-[80vw] max-w-[900px]" />
      </div>
      <div className="relative max-w-5xl mx-auto text-center">
        <Eyebrow>Próximo passo</Eyebrow>
        <h2 className="text-display text-5xl sm:text-7xl leading-[0.92] mt-6">
          Pronto para transformar promessas em resultados práticos para seu Negócio? Aplique-se já.
        </h2>
        <p className="text-lg opacity-70 mt-8 max-w-2xl mx-auto">
          Após o preenchimento deste formulário, em breve alguém da nossa equipe entrará em contato via WhatsApp ou Ligação. Entenderemos sua necessidade e marcaremos uma reunião online para te dizer como podemos ajudar.
        </p>

        <div className="mt-16 max-w-lg mx-auto">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t hairline px-5 sm:px-8 py-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-6 items-center justify-between text-sm text-muted-foreground">
        <div className="flex items-center gap-3">
          <img src={logoWhite} alt="UP23" className="h-6" />
          <span>© {new Date().getFullYear()} UP23 Company. Todos os direitos reservados.</span>
        </div>
        <a href="https://wa.me/5535984139859" target="_blank" rel="noreferrer" className="hover:text-foreground transition">
          WhatsApp: (35) 98413-9859
        </a>
      </div>
    </footer>
  );
}

function Landing() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <Marquee />
      <Problem />
      <Solution />
      <Services />
      <Process />
      <Differentials />
      <Proof />
      <About />
      <FinalCTA />
      <Footer />
    </main>
  );
}
