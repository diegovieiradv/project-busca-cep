export default function FeatureIndicators() {
  const features = [
    { label: "Rapido", desc: "Consulta em segundos", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
    )},
    { label: "Confiavel", desc: "Dados do ViaCEP", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    )},
    { label: "Gratuito", desc: "Uso livre e sem cadastro", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
    )},
  ];

  return (
    <section className="mx-auto max-w-4xl px-6 grid grid-cols-1 sm:grid-cols-3 gap-4" aria-label="Indicadores do servico">
      {features.map((f) => (
        <div key={f.label} className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/20 p-5 shadow-lg shadow-black/5 flex items-center gap-4 hover:shadow-xl transition-shadow duration-300">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0f3d7a]/10 text-[#0f3d7a]">{f.icon}</span>
          <div>
            <h3 className="font-extrabold text-[#0f3d7a]">{f.label}</h3>
            <p className="text-xs text-gray-600">{f.desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
