# Frontend do Busca CEP

Interface em português brasileiro que consulta endereços pela API do [Busca CEP](../README.md). Usa Next.js (Pages Router), TypeScript e Tailwind CSS.

## Executar

Com Node.js 22+, dentro desta pasta:

```bash
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). A API padrão é `http://localhost:8080`. Se precisar apontar para outro ambiente, defina `NEXT_PUBLIC_API_BASE_URL` em `.env.local`. Essa variável é pública: não coloque senhas ou chaves nela.

## Verificar

```bash
npm run lint
npm test -- --runInBand
npm run build
```

[Aplicação publicada](https://project-busca-cep.vercel.app/) · [Como iniciar a API](../README.md#executar-localmente)
