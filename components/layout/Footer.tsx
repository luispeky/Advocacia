export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-4">
        {/* Logo */}
        <div>
          <h2 className="text-2xl font-bold tracking-[0.2em] text-amber-400">
            ADVOCACIA
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-400">
            Excelência jurídica, ética e compromisso com a defesa dos direitos
            dos nossos clientes, oferecendo atendimento personalizado e soluções
            estratégicas.
          </p>
        </div>

        {/* Navegação */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Navegação
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <a href="#inicio" className="transition hover:text-amber-400">
                Início
              </a>
            </li>

            <li>
              <a href="#sobre" className="transition hover:text-amber-400">
                Sobre
              </a>
            </li>

            <li>
              <a href="#areas" className="transition hover:text-amber-400">
                Áreas de Atuação
              </a>
            </li>

            <li>
              <a href="#contato" className="transition hover:text-amber-400">
                Contato
              </a>
            </li>
          </ul>
        </div>

        {/* Contato */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Contato
          </h3>

          <ul className="space-y-3 text-sm">
            <li>(00) 00000-0000</li>
            <li>contato@advocacia.com.br</li>
            <li>Segunda a Sexta</li>
            <li>08:00 às 18:00</li>
          </ul>
        </div>

        {/* Endereço */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Endereço
          </h3>

          <p className="text-sm leading-7 text-slate-400">
            Av. Exemplo, 123
            <br />
            Centro
            <br />
            Sua Cidade - UF
            <br />
            CEP 00000-000
          </p>
        </div>
      </div>

      {/* Linha inferior */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} ADVOCACIA. Todos os direitos reservados.
          </p>

          <div className="flex gap-6">
            <a href="#" className="transition hover:text-amber-400">
              Política de Privacidade
            </a>

            <a href="#" className="transition hover:text-amber-400">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}