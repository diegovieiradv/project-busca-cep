export default function Footer() {
  return (
    <footer className="relative z-10 bg-white/70 backdrop-blur-md border-t border-white/20 mt-auto">
      <div className="mx-auto max-w-6xl px-6 py-5 text-xs text-[#0f3d7a]/60 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>Busca CEP &bull; Dados fornecidos por <a href="https://viacep.com.br" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0f3d7a]">ViaCEP</a> &bull; Projeto open source</p>
      </div>
    </footer>
  );
}
