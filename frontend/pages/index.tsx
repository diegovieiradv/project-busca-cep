import Head from "next/head";
import Header from "@/components/Header";
import Background from "@/components/Background";
import FeatureIndicators from "@/components/FeatureIndicators";
import Footer from "@/components/Footer";
import CepLookup from "@/components/CepLookup";

export default function Home() {
  return (
    <Background>
      <Head>
        <title>Busca CEP - Consulta de Endereco</title>
        <meta name="description" content="Consulte enderecos completos a partir de um CEP brasileiro." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" />
      </Head>

      <Header />

      <main className="flex flex-col flex-grow items-center justify-center px-6 pt-16 pb-8">
        {/* Hero */}
        <section className="mx-auto max-w-4xl text-center space-y-6">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight drop-shadow-lg leading-tight">
            Busca CEP
          </h1>
          <p className="text-xl sm:text-2xl text-white/90 font-medium drop-shadow">Consulte enderecos de forma rapida e facil</p>
          <p className="text-sm sm:text-base text-white/70 max-w-xl mx-auto">Digite um CEP e descubra o logradouro, bairro, cidade e estado.</p>
        </section>

        {/* Busca */}
        <section className="mx-auto mt-12 w-full max-w-lg" aria-label="Formulario de busca">
          <CepLookup />
        </section>

        {/* Indicadores */}
        <div className="mt-16"><FeatureIndicators /></div>
      </main>

      <Footer />
    </Background>
  );
}


