"use client";

import Counter from "@/components/ui/Counter";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Imagem de fundo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-950/75" />

      {/* Gradiente */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-950/80 to-transparent" />

      {/* Conteúdo */}
      <div className="relative mx-auto flex w-full max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl pt-28">

          <span className="inline-block border-l-4 border-amber-400 pl-4 text-sm uppercase tracking-[0.4em] text-amber-400">
            Advocacia Especializada
          </span>

          <h1 className="mt-8 text-5xl font-light leading-tight text-white md:text-7xl">
            Segurança jurídica para proteger o que realmente importa.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
            Atendimento personalizado, atuação estratégica e compromisso com os
            melhores resultados.
          </p>

          {/* Botões */}
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">

            <a
              href="#contato"
              className="rounded-md bg-amber-400 px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest text-slate-950 transition hover:bg-amber-300"
            >
              Agendar Consulta
            </a>

            <a
              href="#sobre"
              className="rounded-md border border-white/20 px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest text-white transition hover:border-amber-400 hover:text-amber-400"
            >
              Conheça o Escritório
            </a>

          </div>

          {/* Estatísticas */}
          <div className="mt-20 grid grid-cols-3 gap-10 border-t border-white/10 pt-10">

            <div>
              <h3 className="text-5xl font-light text-amber-400">
                <Counter end={15} suffix="+" />
              </h3>

              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-400">
                Anos
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-light text-amber-400">
                <Counter end={2000} suffix="+" duration={3} />
              </h3>

              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-400">
                Casos
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-light text-amber-400">
                <Counter end={98} suffix="%" />
              </h3>

              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-400">
                Aprovação
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}