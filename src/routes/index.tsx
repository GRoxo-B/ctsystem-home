import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Phone, Cloud, Network, Check, BookOpen, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "CTSystem — Gestão de Telecom e Redução de Custos" },
      {
        name: "description",
        content:
          "Especialistas em gestão de Telecom. Reduza de 30% a 40% dos custos com consultoria, TEM e PABX virtual da CTSystem.",
      },
      { property: "og:title", content: "CTSystem — Gestão de Telecom" },
      {
        property: "og:description",
        content: "Consultoria, gestão de custos e soluções em Telecom e TI.",
      },
    ],
  }),
});

function Nav() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-md bg-[image:var(--gradient-hero)] text-primary-foreground font-bold text-sm">
            CT
          </div>
          <span className="font-semibold tracking-tight">CTSystem</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#solucoes" className="hover:text-foreground transition-colors">
            Soluções
          </a>
          <a href="#metodologia" className="hover:text-foreground transition-colors">
            Metodologia
          </a>
          <a href="#depoimentos" className="hover:text-foreground transition-colors">
            Depoimentos
          </a>
          <a href="#contato" className="hover:text-foreground transition-colors">
            Contato
          </a>
        </nav>
        <Button size="sm" asChild>
          <a href="#contato">Fale conosco</a>
        </Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--foreground) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="mx-auto max-w-6xl px-6 text-center">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Especialistas em Gestão de Telecom há mais de 20 anos
        </div>
        <h1 className="mx-auto max-w-4xl text-balance text-5xl font-semibold tracking-tight md:text-7xl">
          Reduza até{" "}
          <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">
            40% dos custos
          </span>{" "}
          de Telecom da sua empresa.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
          Consultoria, gestão mensal e soluções em TI e Telecom com metodologia própria para
          otimizar recursos e garantir resultados contínuos.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="group" asChild>
            <a href="#contato">
              Solicitar diagnóstico
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#solucoes">Conheça as soluções</a>
          </Button>
        </div>

        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-elegant)]">
          <img
            src="/telecom-hero.svg"
            alt="Ilustração de rede e gestão de telecom corporativo"
            className="h-auto w-full"
            loading="eager"
          />
        </div>

        <div className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-8 border-t border-border pt-10">
          {[
            { k: "30–40%", v: "Redução média de custos" },
            { k: "+20 anos", v: "Experiência em Telecom e TI" },
            { k: "100%", v: "Foco em resultados" },
          ].map((s) => (
            <div key={s.v} className="text-center">
              <div className="text-2xl font-semibold tracking-tight md:text-3xl">{s.k}</div>
              <div className="mt-1 text-xs text-muted-foreground md:text-sm">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const solutions = [
  {
    icon: BarChart3,
    title: "Consultoria em Telecom",
    desc: "Mapeamos toda sua estrutura, identificamos oportunidades e entregamos em média 30% a 40% de redução de custos.",
  },
  {
    icon: Cloud,
    title: "Gestão Mensal de Custos",
    desc: "TEM (Telecom Expense Management) com inventário, controle de custos e melhoria contínua via PDCA.",
  },
  {
    icon: Phone,
    title: "CTSystem Voz — PABX Virtual",
    desc: "PABX e ramais na nuvem, usando apenas sua internet. Qualidade, disponibilidade e tarifas competitivas.",
  },
  {
    icon: Network,
    title: "Soluções em TI e Telecom",
    desc: "Como integradores, buscamos a infraestrutura e os sistemas ideais para a necessidade do seu negócio.",
  },
];

function Solutions() {
  return (
    <section id="solucoes" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-medium uppercase tracking-widest text-accent">
            Soluções
          </span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Tudo o que sua empresa precisa em Telecom.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Da consultoria estratégica à operação contínua — soluções completas para reduzir custos
            e elevar a qualidade dos serviços.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {solutions.map((s) => (
            <div
              key={s.title}
              className="group relative bg-card p-8 transition-colors hover:bg-secondary"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-background">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <div className="mt-6 inline-flex items-center text-sm font-medium text-primary">
                Saiba mais
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="border-t border-border bg-secondary/40 py-24">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2 md:items-center">
        <div>
          <span className="text-xs font-medium uppercase tracking-widest text-accent">
            Quem somos
          </span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Especialistas em otimização de Telecom.
          </h2>
          <p className="mt-5 text-muted-foreground">
            A CTSystem é uma empresa focada em redução de custos e otimização de recursos de
            Telecom. Ajudamos nossos clientes a obter a melhor relação custo-benefício dos serviços
            contratados das operadoras.
          </p>
          <p className="mt-4 text-muted-foreground">
            Nossos consultores, com mais de 20 anos de experiência em Telecom e TI, mapeiam
            oportunidades e implementam ações com foco em melhoria contínua — usando metodologia e
            ferramentas exclusivas.
          </p>
        </div>
        <ul className="space-y-4">
          {[
            "Diagnóstico completo da sua estrutura atual",
            "Negociação e auditoria com operadoras",
            "Implantação de TEM e governança contínua",
            "Modelo de remuneração baseado em resultados",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
            >
              <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section id="depoimentos" className="border-t border-border py-24">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Quote className="mx-auto h-10 w-10 text-accent" />
        <blockquote className="mt-6 text-balance text-2xl font-medium leading-snug tracking-tight md:text-3xl">
          “Após a primeira análise das contas, criou-se uma expectativa de 30% de economia. Ao final
          do trabalho, constatamos algo em torno de <span className="text-accent">50%</span>.”
        </blockquote>
        <div className="mt-8 text-sm">
          <div className="font-semibold">Jorge Vacarini</div>
          <div className="text-muted-foreground">CFO — IGB Indústria Gráfica Brasileira</div>
        </div>
      </div>
    </section>
  );
}

function Methodology() {
  return (
    <section id="metodologia" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-[image:var(--gradient-hero)] p-10 md:p-16">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div className="text-primary-foreground">
              <span className="text-xs font-medium uppercase tracking-widest opacity-80">
                Metodologia
              </span>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
                Metodologia que dá resultados.
              </h2>
              <p className="mt-5 max-w-xl opacity-90">
                Conheça a metodologia através do livro escrito pelo idealizador da CTSystem, Claudio
                Basso — um guia prático de implementação de TEM para grandes organizações.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" variant="secondary" asChild>
                  <a
                    href="http://www.amazon.com/Telecom-Expense-Management-Large-Organizations/dp/1491720018"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Adquira na Amazon
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  asChild
                >
                  <a href="#contato">Fale com um consultor</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="mx-auto flex aspect-[3/4] w-56 items-center justify-center rounded-xl bg-background/95 p-6 shadow-2xl">
                <div className="text-center">
                  <BookOpen className="mx-auto h-10 w-10 text-primary" />
                  <div className="mt-4 text-sm font-semibold">Telecom Expense Management</div>
                  <div className="mt-1 text-xs text-muted-foreground">for Large Organizations</div>
                  <div className="mt-6 text-[10px] uppercase tracking-widest text-muted-foreground">
                    Claudio Basso
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    if (params.get("enviado") !== "1") return;

    setShowSuccess(true);
    params.delete("enviado");
    const query = params.toString();
    const hash = window.location.hash || "#contato";
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${hash}`;
    window.history.replaceState({}, "", nextUrl);
  }, []);

  return (
    <section id="contato" className="border-t border-border py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          Pronto para reduzir seus custos de Telecom?
        </h2>
        <p className="mt-4 text-muted-foreground">
          Solicite um diagnóstico sem compromisso. Nossa remuneração depende do sucesso da operação
          — se não houver economia, você não paga nada.
        </p>
        {showSuccess && (
          <p className="mt-6 rounded-md border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Mensagem enviada com sucesso. Nosso time vai entrar em contato em breve.
          </p>
        )}
        <form
          name="contato"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          action="/?enviado=1#contato"
          className="mt-10 space-y-4 text-left"
        >
          <input type="hidden" name="form-name" value="contato" />
          <p className="hidden">
            <label>
              Nao preencha este campo: <input name="bot-field" />
            </label>
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium">Nome</span>
              <input
                name="nome"
                type="text"
                required
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium">Empresa</span>
              <input
                name="empresa"
                type="text"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium">E-mail</span>
              <input
                name="email"
                type="email"
                required
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium">Telefone</span>
              <input
                name="telefone"
                type="tel"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          </div>

          <label className="space-y-2">
            <span className="text-sm font-medium">Mensagem</span>
            <textarea
              name="mensagem"
              required
              rows={5}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button size="lg" type="submit" className="group">
              Enviar contato
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#solucoes">Ver soluções</a>
            </Button>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Ao enviar, você concorda em ser contatado pela equipe da CTSystem.
          </p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground md:flex-row">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-md bg-[image:var(--gradient-hero)] text-primary-foreground text-xs font-bold">
            CT
          </div>
          <span>© {new Date().getFullYear()} CTSystem. Todos os direitos reservados.</span>
        </div>
        <div className="flex gap-6">
          <a href="#solucoes" className="hover:text-foreground">
            Soluções
          </a>
          <a href="#metodologia" className="hover:text-foreground">
            Metodologia
          </a>
          <a href="#contato" className="hover:text-foreground">
            Contato
          </a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Solutions />
      <About />
      <Testimonial />
      <Methodology />
      <CTA />
      <Footer />
    </main>
  );
}
