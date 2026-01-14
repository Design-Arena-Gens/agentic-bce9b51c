"use client";

import type { Testimony } from "@/lib/testimonies";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

type Props = {
  testimony: Testimony;
};

export function TestimonyCard({ testimony }: Props) {
  const formattedDate = format(parseISO(testimony.publishedAt), "PPP", {
    locale: ptBR,
  });

  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_45px_-25px_rgba(15,23,42,0.65)] backdrop-blur transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/10">
      <div className="space-y-4 text-pretty">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200/50 bg-emerald-200/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-100">
          {testimony.category}
        </span>
        <h3 className="text-lg font-semibold text-white">
          {testimony.headline}
        </h3>
        <p className="text-sm text-slate-200/80">{testimony.content}</p>
      </div>

      <footer className="mt-8 flex items-center justify-between text-sm text-slate-200/70">
        <div>
          <p className="font-semibold text-white">{testimony.name}</p>
          <p>{testimony.role}</p>
        </div>
        <div className="text-right">
          <p>{testimony.location}</p>
          <time dateTime={testimony.publishedAt}>{formattedDate}</time>
        </div>
      </footer>

      {testimony.highlight ? (
        <span className="pointer-events-none absolute inset-x-0 -top-16 mx-auto h-36 w-36 rounded-full bg-emerald-400/20 blur-3xl transition duration-500 group-hover:bg-emerald-300/30" />
      ) : null}
    </article>
  );
}
