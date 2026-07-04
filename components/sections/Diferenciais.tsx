import {
  ShieldCheck,
  Briefcase,
  UsersRound,
  BadgeCheck,
} from "lucide-react";

const diferenciais = [
  {
    icon: ShieldCheck,
    title: "Ética e Transparência",
    description:
      "Atuação responsável e comunicação clara em cada etapa.",
  },
  {
    icon: Briefcase,
    title: "Experiência Jurídica",
    description:
      "Estratégias sólidas para diferentes áreas do Direito.",
  },
  {
    icon: UsersRound,
    title: "Atendimento Exclusivo",
    description:
      "Cada cliente recebe atenção personalizada.",
  },
  {
    icon: BadgeCheck,
    title: "Compromisso",
    description:
      "Foco na melhor solução para cada caso.",
  },
];

export default function Diferenciais() {
  return (
    <section
      id="diferenciais"
      className="bg-slate-50 py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Cabeçalho */}

        <div className="mx-auto mb-20 max-w-2xl text-center">

          <span className="border-l-4 border-amber-400 pl-4 text-sm uppercase tracking-[0.4em] text-amber-500">
            Diferenciais
          </span>

          <h2 className="mt-8 text-5xl font-light leading-tight text-slate-900">
            Excelência em cada atendimento.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Soluções jurídicas com estratégia, segurança e compromisso.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2">

          {diferenciais.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-xl border border-slate-200 bg-white p-10 transition-all duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-2xl"
              >

                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-slate-950 transition-colors duration-300 group-hover:bg-amber-400">

                  <Icon
                    size={30}
                    className="text-amber-400 transition-colors duration-300 group-hover:text-slate-950"
                  />

                </div>

                <h3 className="text-2xl font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

        {/* CTA */}

        <div className="mt-24 rounded-2xl bg-slate-950 px-10 py-16 text-center">

          <h3 className="text-4xl font-light text-white">
            Atendimento jurídico com confiança e excelência.
          </h3>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Conte com uma atuação estratégica para proteger seus interesses.
          </p>

          <a
            href="#contato"
            className="mt-10 inline-block rounded-md bg-amber-400 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-slate-950 transition duration-300 hover:bg-amber-300"
          >
            Agendar Consulta
          </a>

        </div>

      </div>
    </section>
  );
}