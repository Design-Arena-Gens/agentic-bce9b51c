"use client";

import { useMemo, useState } from "react";
import { Testimony, testimonyCategories, testimonies } from "@/lib/testimonies";
import { TestimonyCard } from "@/components/testimony-card";
import { toast } from "sonner";

type Draft = {
  name: string;
  role: string;
  location: string;
  headline: string;
  content: string;
  category: Testimony["category"];
};

const emptyDraft: Draft = {
  name: "",
  role: "",
  location: "",
  headline: "",
  content: "",
  category: "Comunidade",
};

export function TestimonyBoard() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof testimonyCategories)[number]>("Todos");
  const [items, setItems] = useState<Testimony[]>(() => testimonies);
  const [draft, setDraft] = useState<Draft>(emptyDraft);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "Todos") {
      return items;
    }
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const storyCount = useMemo(
    () =>
      items.reduce<Record<Testimony["category"], number>>(
        (acc, item) => ({
          ...acc,
          [item.category]: (acc[item.category] ?? 0) + 1,
        }),
        {
          Comunidade: 0,
          Carreira: 0,
          Família: 0,
          Fé: 0,
          Superação: 0,
        },
      ),
    [items],
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft.name.trim() || !draft.headline.trim() || !draft.content.trim()) {
      toast.error("Preencha pelo menos nome, título e relato.");
      return;
    }

    const newItem: Testimony = {
      ...draft,
      id: `novo-${Date.now()}`,
      publishedAt: new Date().toISOString().slice(0, 10),
    };

    setItems((previous) => [newItem, ...previous]);
    setDraft(emptyDraft);
    setSelectedCategory("Todos");
    toast.success("Obrigado por compartilhar sua história!");
  }

  return (
    <section className="space-y-16">
      <div className="rounded-[2.5rem] border border-white/10 bg-slate-900/60 p-6 shadow-inner backdrop-blur lg:p-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              Histórias em destaque
            </h2>
            <p className="text-sm text-slate-200/70">
              Impactos reais compartilhados por quem vive a transformação.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {testimonyCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  selectedCategory === category
                    ? "border-emerald-500 bg-emerald-400/20 text-white shadow-[0_0_25px_rgba(16,185,129,0.35)]"
                    : "border-white/15 bg-transparent text-slate-200 hover:border-emerald-400/70 hover:text-white"
                }`}
              >
                {category}
                {category !== "Todos" ? (
                  <span className="ml-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-white/10 px-2 text-xs text-emerald-100">
                    {storyCount[category]}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {filteredItems.map((testimony) => (
            <TestimonyCard key={testimony.id} testimony={testimony} />
          ))}
          {filteredItems.length === 0 ? (
            <div className="col-span-full flex items-center justify-center rounded-3xl border border-dashed border-white/20 bg-white/5 p-8 text-center text-slate-200/70">
              Nenhum relato nessa categoria (ainda!).
            </div>
          ) : null}
        </div>
      </div>

      <div className="rounded-[2.5rem] border border-emerald-500/30 bg-emerald-500/10 p-6 shadow-lg backdrop-blur lg:p-12">
        <div className="mx-auto max-w-3xl space-y-6 text-pretty text-center">
          <h3 className="text-2xl font-semibold text-emerald-100">
            Conte o que a transformação significou para você
          </h3>
          <p className="text-sm text-emerald-50/80">
            Relatos inspiram outras pessoas a acreditarem no impossível. Seu
            testemunho pode acender esperança em alguém.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 grid max-w-4xl gap-6 text-left"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-emerald-50/80">
              Nome
              <input
                className="rounded-2xl border border-emerald-200/20 bg-slate-950/70 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400 focus:ring-emerald-400/50"
                value={draft.name}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                placeholder="Seu nome completo"
                required
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-emerald-50/80">
              Atuação ou papel
              <input
                className="rounded-2xl border border-emerald-200/20 bg-slate-950/70 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400 focus:ring-emerald-400/50"
                value={draft.role}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    role: event.target.value,
                  }))
                }
                placeholder="Voluntário, mentor, estudante..."
              />
            </label>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-emerald-50/80">
              Cidade / Estado
              <input
                className="rounded-2xl border border-emerald-200/20 bg-slate-950/70 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400 focus:ring-emerald-400/50"
                value={draft.location}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    location: event.target.value,
                  }))
                }
                placeholder="Ex.: Recife, PE"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm text-emerald-50/80">
              Categoria
              <select
                className="appearance-none rounded-2xl border border-emerald-200/20 bg-slate-950/70 px-4 py-3 text-base text-white outline-none transition focus:border-emerald-400 focus:ring-emerald-400/50"
                value={draft.category}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    category: event.target.value as Draft["category"],
                  }))
                }
              >
                {testimonyCategories
                  .filter((category) => category !== "Todos")
                  .map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-2 text-sm text-emerald-50/80">
            Título do seu testemunho
            <input
              className="rounded-2xl border border-emerald-200/20 bg-slate-950/70 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400 focus:ring-emerald-400/50"
              value={draft.headline}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  headline: event.target.value,
                }))
              }
              placeholder="Qual é a mensagem principal da sua história?"
              required
            />
          </label>

          <label className="flex flex-col gap-2 text-sm text-emerald-50/80">
            Compartilhe seu relato
            <textarea
              className="min-h-[160px] rounded-2xl border border-emerald-200/20 bg-slate-950/70 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400 focus:ring-emerald-400/50"
              value={draft.content}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  content: event.target.value,
                }))
              }
              placeholder="Como sua vida ou comunidade foi transformada?"
              required
            />
          </label>

          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-3 self-start rounded-full bg-emerald-400 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-emerald-300 hover:shadow-[0_20px_45px_-25px_rgba(16,185,129,0.75)]"
          >
            Enviar testemunho
            <span className="text-xl transition group-hover:translate-x-1">
              →
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
