import { useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { fetchCep } from "@/src/api";
import { ApiError } from "@/src/types";
import type { EnderecoResponse } from "@/src/types";

export interface CepLookupProps {
  /** CEP pré-preenchido no campo de busca. */
  initialCep?: string;
}

/** Estado do formulário de busca. */
export interface CepLookupState {
  cep: string;
  loading: boolean;
  error: string | null;
  result: EnderecoResponse | null;
}

/** Traduz a exceção capturada em uma mensagem exibível ao usuário. */
function describeError(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }
  return "Erro inesperado ao consultar o CEP. Tente novamente.";
}

/**
 * Formulário de busca de CEP: input + botão, com estados de carregamento,
 * erro e resultado.
 *
 * Aceita o CEP com ou sem hífen (o backend normaliza). A consulta é feita
 * via `fetchCep`.
 */
export default function CepLookup({ initialCep = "" }: CepLookupProps) {
  const [state, setState] = useState<CepLookupState>({
    cep: initialCep,
    loading: false,
    error: null,
    result: null,
  });

  const handleSubmit = async (event?: FormEvent<HTMLFormElement>): Promise<void> => {
    event?.preventDefault();

    const cep = state.cep.trim();
    if (state.loading || cep.length === 0) {
      return;
    }

    setState((current) => ({ ...current, loading: true, error: null, result: null }));
    try {
      const endereco = await fetchCep(cep);
      setState((current) => ({ ...current, result: endereco }));
    } catch (error) {
      setState((current) => ({ ...current, error: describeError(error) }));
    } finally {
      setState((current) => ({ ...current, loading: false }));
    }
  };

  // Enter no input submete o formulário; preventDefault cancela a submissão
  // implícita do navegador para não disparar duas buscas.
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === "Enter") {
      event.preventDefault();
      void handleSubmit();
    }
  };

  const { cep, loading, error, result } = state;

  return (
    <section className="mx-auto mt-6 w-full max-w-md rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm p-4 shadow-lg shadow-black/5">
      <form
        onSubmit={(event) => void handleSubmit(event)}
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label htmlFor="cep" className="mb-1 block text-sm font-medium text-gray-700">
            CEP
          </label>
          <input
            id="cep"
            name="cep"
            type="text"
            placeholder="23565-100 ou 23565100"
            value={cep}
            onChange={(event) => setState((current) => ({ ...current, cep: event.target.value }))}
            onKeyDown={handleKeyDown}
            disabled={loading}
            autoComplete="postal-code"
            className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-[#0f3d7a]/50 focus:outline-none focus:ring-2 focus:ring-[#0f3d7a]/30 disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-200"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-xl bg-[#0f3d7a] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0f3d7a]/90 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#0f3d7a] transition-all duration-200 shadow-md hover:shadow-lg"
        >
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </form>

      {loading && (
        <p role="status" className="mt-4 text-sm text-gray-600 flex items-center gap-2">
          <svg className="animate-spin -ml-1 h-4 w-4 text-[#0f3d7a]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="h-4 w-4" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeOpacity="0.25" strokeLinecap="round" strokeDasharray="16.4" strokeDashoffset="8.2"></circle>
            <path className="h-4 w-4" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.354 1.336 6.387 3.528 8.326l-.001-.001z" fill="currentColor"></path>
          </svg>
          Pesquisando...
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50/80 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {result && (
        <div
          role="region"
          aria-label="Resultado da busca"
          className="mt-4 space-y-2 rounded-xl border border-gray-200 bg-gray-50/80 p-4 text-sm text-gray-900"
        >
          <p>
            <span className="font-medium text-[#0f3d7a]">CEP:</span> {result.cep}
          </p>
          <p>
            <span className="font-medium text-[#0f3d7a]">Logradouro:</span> {result.logradouro}
          </p>
          <p>
            <span className="font-medium text-[#0f3d7a]">Bairro:</span> {result.bairro}
          </p>
          <p>
            <span className="font-medium text-[#0f3d7a]">Cidade/UF:</span> {result.localidade}/{result.uf}
          </p>
          {result.complemento && (
            <p>
              <span className="font-medium text-[#0f3d7a]">Complemento:</span> {result.complemento}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
