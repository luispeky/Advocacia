import Image from "next/image";

export default function Sobre() {
  return (
    <section
      id="sobre"
      className="bg-white py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2 lg:px-8">

        {/* Imagem */}
        <div className="relative">
          <div className="absolute -left-5 -top-5 h-full w-full rounded-xl border border-amber-400" />

          <Image
            src="/images/sobre.jpg"
            alt="Escritório de Advocacia"
            width={700}
            height={850}
            className="relative rounded-xl object-cover shadow-2xl"
          />
        </div>

        {/* Conteúdo */}
        <div>

          <span className="border-l-4 border-amber-400 pl-4 text-sm uppercase tracking-[0.4em] text-amber-500">
            Sobre o Escritório
          </span>

          <h2 className="mt-8 text-5xl font-light leading-tight text-slate-900">
            Experiência, confiança e excelência em cada atendimento.
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
            Atuamos com estratégia, transparência e dedicação para oferecer
            soluções jurídicas seguras e personalizadas para cada cliente.
          </p>

          {/* Diferenciais */}

          <div className="mt-12 grid gap-8 sm:grid-cols-2">

            <div className="border-l-2 border-amber-400 pl-5">
              <h3 className="font-semibold text-slate-900">
                Atendimento Personalizado
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                Cada caso recebe atenção exclusiva.
              </p>
            </div>

            <div className="border-l-2 border-amber-400 pl-5">
              <h3 className="font-semibold text-slate-900">
                Estratégia Jurídica
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                Soluções planejadas para cada situação.
              </p>
            </div>

            <div className="border-l-2 border-amber-400 pl-5">
              <h3 className="font-semibold text-slate-900">
                Ética e Transparência
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                Relações baseadas em confiança.
              </p>
            </div>

            <div className="border-l-2 border-amber-400 pl-5">
              <h3 className="font-semibold text-slate-900">
                Compromisso
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                Foco na melhor solução para o cliente.
              </p>
            </div>

          </div>

          {/* Botão */}

          <a
            href="#contato"
            className="mt-14 inline-block rounded-md bg-slate-950 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-white transition duration-300 hover:bg-amber-400 hover:text-slate-950"
          >
            Fale Conosco
          </a>

        </div>

      </div>
    </section>
  );
}