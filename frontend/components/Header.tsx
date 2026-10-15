import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-white/20">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0f3d7a] text-white shadow-md shadow-[#0f3d7a]/30">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          </span>
          <span className="text-lg font-extrabold text-[#0f3d7a] tracking-tight">Busca CEP</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-[#0f3d7a]/80">
          <Link href="/" className="hover:text-[#0f3d7a] transition-colors">Inicio</Link>
          <Link href="/sobre" className="hover:text-[#0f3d7a] transition-colors">Sobre</Link>
          <a href="https://viacep.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-[#0f3d7a] transition-colors">ViaCEP</a>
        </nav>
      </div>
    </header>
  );
}

