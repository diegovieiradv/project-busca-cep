import Head from "next/head";
import Link from "next/link";
import Header from "@/components/Header";
import Background from "@/components/Background";
import Footer from "@/components/Footer";

export default function Sobre() {
  return (
    <Background>
      <Head>
        <title>Sobre - Busca CEP</title>
        <meta name="description" content="Saiba mais sobre o projeto Busca CEP" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" />
      </Head>

      <Header />

      <main className="flex flex-col flex-grow items-center justify-center px-6 pt-16 pb-8">
        <section className="mx-auto max-w-4xl text-center space-y-8">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight drop-shadow-lg leading-tight">
            Sobre o Busca CEP
          </h1>
          <p className="text-xl sm:text-2xl text-white/90 font-medium drop-shadow">
            Uma ferramenta simples e eficiente para consulta de CEPs brasileiros
          </p>
          <div className="mt-10 space-y-6 max-w-2xl text-white/80">
            <p>
              O Busca CEP foi desenvolvido para facilitar a consulta de endereços a partir de CEPs brasileiros,
              utilizando a API pública do ViaCEP como fonte de dados.
            </p>
            <p>
              O projeto utiliza tecnologias modernas como Next.js, React e TypeScript para proporcionar uma
              experiência rápida, segura e acessível em todos os dispositivos.
            </p>
            <p>
              Todos os dados são obtidos diretamente do ViaCEP em tempo real, garantindo precisão e
              atualização constante das informações.
            </p>
            <p className="mt-4">
              <strong>Funcionalidades:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 mt-2 text-left">
              <li>Consulta rápida de CEP com ou sem hífen</li>
              <li>Exibição completa de logradouro, bairro, cidade e estado</li>
              <li>Informações de complemento quando disponíveis</li>
              <li>Interface responsiva para mobile e desktop</li>
              <li>Design moderno com visual inspirado no Rio de Janeiro</li>
            </ul>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl bg-[#0f3d7a] px-6 py-3 text-sm font-medium text-white hover:bg-[#0f3d7a]/90 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Voltar para a busca
          </Link>
        </section>
      </main>

      <Footer />
    </Background>
  );
}

