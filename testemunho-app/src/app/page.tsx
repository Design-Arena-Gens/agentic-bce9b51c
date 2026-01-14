import Link from "next/link";
import { TestimonyBoard } from "@/components/testimony-board";

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-slate-950">
      <div className="pointer-events-none absolute inset-x-0 top-[-20rem] hidden h-[40rem] rounded-full bg-gradient-to-br from-emerald-400/40 via-white/10 to-slate-900/0 blur-3xl md:block" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),_transparent_60%)]" />

      <header className="relative bg-gradient-to-b from-slate-950 via-slate-950/95 to-slate-950/70 px-6 py-24 sm:px-10 lg:px-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-20">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl space-y-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-widest text-emerald-100">
                Movimento Testemunho Vivo
              </span>
              <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Histórias reais que acendem fé e esperança
              </h1>
              <p className="max-w-2xl text-pretty text-lg leading-relaxed text-slate-200/80">
                Reunimos testemunhos que mostram como o cuidado, a generosidade
                e a fé continuam transformando pessoas, famílias e comunidades.
                Leia, compartilhe e inspire novos começos.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#historias"
                  className="inline-flex items-center gap-3 rounded-full bg-emerald-400 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-emerald-300 hover:shadow-[0_20px_45px_-25px_rgba(16,185,129,0.75)]"
                >
                  Ver testemunhos
                  <span className="text-xl">↓</span>
                </Link>
                <a
                  href="#compartilhe"
                  className="inline-flex items-center gap-3 rounded-full border border-emerald-200/40 bg-transparent px-6 py-3 text-base font-semibold text-emerald-100 transition hover:border-emerald-300 hover:bg-emerald-500/10"
                >
                  Compartilhar história
                </a>
              </div>
            </div>
            <div className="relative flex w-full max-w-sm flex-col gap-4 rounded-[2.5rem] border border-white/10 bg-white/10 p-6 text-slate-100 backdrop-blur">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100/80">
                Impacto em 2024
              </span>
              <div className="grid grid-cols-2 gap-6 text-left text-sm">
                <div>
                  <p className="text-3xl font-semibold text-white">3.120</p>
                  <p className="text-slate-200/70">Famílias apoiadas</p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-white">86%</p>
                  <p className="text-slate-200/70">
                    Relataram esperança renovada
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-white">420</p>
                  <p className="text-slate-200/70">Voluntários ativos</p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-white">18</p>
                  <p className="text-slate-200/70">
                    Cidades transformadas juntos
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-200/70">
                Todos os relatos são acompanhados pela equipe do movimento para
                garantir autenticidade e respeito às pessoas envolvidas.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-28 px-6 pb-24 sm:px-10 lg:px-24">
        <section className="grid gap-10 rounded-[2.5rem] border border-white/10 bg-white/5 p-10 shadow-[0_35px_80px_-40px_rgba(15,23,42,0.85)] backdrop-blur lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-white">
              Por que compartilhar seu testemunho?
            </h2>
            <p className="text-pretty text-sm text-slate-200/80">
              Testemunhos são sementes de esperança. Eles conectam histórias que
              talvez nunca se cruzassem e nos lembram de que nenhum recomeço é
              pequeno demais. Ao publicar seu relato, você fortalece quem está
              começando hoje.
            </p>
            <ul className="grid gap-4 text-sm text-slate-200/80">
              <li className="rounded-3xl border border-emerald-300/30 bg-emerald-500/10 p-4">
                Amplie a fé de quem precisa acreditar em mudanças reais.
              </li>
              <li className="rounded-3xl border border-white/15 bg-white/10 p-4">
                Inspire novas iniciativas de impacto social em sua cidade.
              </li>
              <li className="rounded-3xl border border-white/15 bg-white/10 p-4">
                Conecte-se com uma rede que potencializa boas histórias.
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 text-sm text-slate-200/80">
            <h3 className="text-lg font-semibold text-white">
              Como cuidamos de cada história
            </h3>
            <p className="mt-4">
              Antes da publicação, revisamos cada testemunho com carinho para
              preservar a verdade dos relatos e proteger todas as pessoas
              envolvidas. Se você optar, nossa equipe também pode entrar em
              contato para gravar um depoimento em vídeo.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Histórias sensíveis recebem acompanhamento especial e podem ser
              publicadas de forma anônima.
            </p>
          </div>
        </section>

        <div id="historias">
          <TestimonyBoard />
        </div>

        <section
          id="compartilhe"
          className="rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-950/80 to-slate-900/50 p-10 text-center shadow-[0_35px_80px_-40px_rgba(0,0,0,0.9)]"
        >
          <h2 className="text-2xl font-semibold text-white">
            Você também pode amplificar essa corrente
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-sm text-slate-200/70">
            Inspire a sua comunidade compartilhando o movimento Testemunho Vivo
            nas redes sociais, igrejas ou empresas. A esperança que você espalha
            pode atravessar fronteiras.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 font-semibold text-white transition hover:border-emerald-400/60 hover:bg-emerald-500/10"
              href="mailto:contato@testemunhovivo.org"
            >
              Convidar para evento
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 font-semibold text-white transition hover:border-emerald-400/60 hover:bg-emerald-500/10"
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              Acompanhar no Instagram
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 font-semibold text-white transition hover:border-emerald-400/60 hover:bg-emerald-500/10"
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noreferrer"
            >
              Entrar no grupo de novidades
            </a>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/10 bg-slate-950/90 px-6 py-10 text-center text-xs text-slate-400 sm:px-10 lg:px-24">
        <p>
          © {new Date().getFullYear()} Movimento Testemunho Vivo. Seguimos juntos
          contando histórias que renovam a fé.
        </p>
      </footer>
    </div>
  );
}
