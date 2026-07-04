import {
  Scale,
  Users,
  BriefcaseBusiness,
  Building2,
  Landmark,
  Shield,
} from "lucide-react";

const areas = [
  {
    icon: Scale,
    title: "Direito Civil",
    description: "Contratos, indenizações e responsabilidade civil.",
  },
  {
    icon: Users,
    title: "Direito de Família",
    description: "Divórcio, guarda, pensão e inventários.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Direito Trabalhista",
    description: "Defesa de empregados e empresas.",
  },
  {
    icon: Building2,
    title: "Direito Empresarial",
    description: "Consultoria jurídica para empresas.",
  },
  {
    icon: Landmark,
    title: "Direito Previdenciário",
    description: "Aposentadorias e benefícios do INSS.",
  },
  {
    icon: Shield,
    title: "Direito Criminal",
    description: "Defesa técnica em todas as fases do processo.",
  },
];

export default function Areas() {
  return (
    <section
      id="areas"
      className="bg-slate-950 py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Cabeçalho */}

        <div className="mx-auto mb-20 max-w-2xl text-center">

          <span className="border-l-4 border-amber-400 pl-4 text-sm uppercase tracking-[0.4em] text-amber-400">
            Áreas de Atuação
          </span>

          <h2 className="mt-8 text-5xl font-light leading-tight">
            Atuação jurídica especializada.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Soluções estratégicas para pessoas físicas e empresas.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {areas.map((area) => {
            const Icon = area.icon;

            return (
              <div
                key={area.title}
                className="group rounded-xl border border-white/10 bg-slate-900/60 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-500/10"
              >

                <div className="mb-8 inline-flex rounded-lg bg-amber-400/10 p-4 transition-colors duration-300 group-hover:bg-amber-400">

                  <Icon
                    size={32}
                    className="text-amber-400 transition-colors duration-300 group-hover:text-slate-950"
                  />

                </div>

                <h3 className="mb-3 text-2xl font-semibold">
                  {area.title}
                </h3>

                <p className="leading-7 text-slate-400">
                  {area.description}
                </p>

                <div className="mt-8 h-px w-full bg-linear-to-r from-amber-400/70 to-transparent" />

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}