export default function Header() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <div className="flex flex-col">
          <span className="text-2xl font-bold tracking-[0.2em] text-amber-400">
            ADVOCACIA
          </span>
          <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Escritório Jurídico
          </span>
        </div>

        {/* Menu */}
        <nav className="hidden items-center gap-10 text-sm font-medium uppercase tracking-wider text-slate-200 lg:flex">
          <a href="#inicio" className="transition hover:text-amber-400">
            Início
          </a>

          <a href="#sobre" className="transition hover:text-amber-400">
            Sobre
          </a>

          <a href="#areas" className="transition hover:text-amber-400">
            Áreas de Atuação
          </a>

          <a href="#equipe" className="transition hover:text-amber-400">
            Equipe
          </a>

          <a href="#contato" className="transition hover:text-amber-400">
            Contato
          </a>
        </nav>

        {/* Botão */}
        <a
          href="#contato"
          className="rounded-md border border-amber-400 px-5 py-2 text-sm font-semibold uppercase tracking-wide text-amber-400 transition duration-300 hover:bg-amber-400 hover:text-slate-950"
        >
          Agendar Consulta
        </a>
      </div>
    </header>
  );
}