# Busca CEP

Aplicação full stack para consultar endereços brasileiros pela API ViaCEP. Experimente o CEP **20040-002**.

**[Abrir demonstração](https://project-busca-cep.vercel.app/)** · **[Portfólio](https://portfolio-diego-vieira.vercel.app/projetos/busca-cep)**

> O frontend está na Vercel e o backend, no Render. A primeira consulta pode demorar enquanto o backend inicia.

## Como funciona

```text
Next.js → GET /api/cep/{cep} → Spring Boot → ViaCEP
```

- **Frontend:** Next.js, TypeScript e Tailwind CSS. A interface mostra carregamento, resultado e erro.
- **Backend:** Java 21, Spring Boot 3.5 e Maven. O controller delega ao serviço, que valida e normaliza o CEP antes da consulta. O cliente ViaCEP configura timeouts e distingue falhas transitórias de um CEP inexistente.
- **Erros:** o handler global mantém o contrato da API para entrada inválida, endereço não encontrado e indisponibilidade do provedor.

## API

```bash
curl http://localhost:8080/api/cep/20040-002
```

| Status | Significado |
| --- | --- |
| `200` | Endereço encontrado: CEP, logradouro, complemento, bairro, localidade e UF. |
| `400` | CEP em formato inválido. |
| `404` | CEP não encontrado. |
| `502` | Falha no provedor de endereços. |

## Executar localmente

Pré-requisitos: **JDK 21** e **Node.js 22+**.

**Terminal 1, na raiz do repositório:**

```bash
bash ./mvnw spring-boot:run
```

No Windows (PowerShell): `.\mvnw.cmd spring-boot:run`.

**Terminal 2, na raiz do repositório:**

```bash
cd frontend
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). O cliente usa `http://localhost:8080` por padrão. Para apontar para outra API, crie `frontend/.env.local` e defina `NEXT_PUBLIC_API_BASE_URL`.

## Testes

```bash
bash ./mvnw test
cd frontend
npm test -- --runInBand
npm run lint
npm run build
```

O último recorte auditado, em dezembro de 2026, registrou **62 testes Java e 9 testes de front-end aprovados**. Os testes Java cobrem validação, respostas da API, erros do provedor e CORS. A consulta à API publicada foi verificada separadamente; isso não substitui uma suíte E2E de navegador.

## Implantação e licença

- O backend pode ser executado em container pelo [Dockerfile](Dockerfile).
- No frontend, defina `NEXT_PUBLIC_API_BASE_URL` ao configurar o deploy da Vercel.
- Licença declarada no projeto: MIT, Diego Vieira de Souza.
