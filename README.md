# Bíblia Online

App de leitura da Bíblia em React Native + Expo (SDK 58) e TypeScript.

## Rodar

```bash
npm install
npx expo start
```

Aperte `a` para abrir no emulador Android ou leia o QR code com o Expo Go no celular.

## Pastas

- `src/app/`: telas (cada arquivo é uma rota)
- `src/components/home/`: partes da tela inicial
- `src/components/ui/`: componentes usados em várias telas
- `src/constants/`: cores, fontes, livros e itens do menu
- `src/hooks/`: medidas responsivas, data de hoje e favoritos
- `src/services/`: texto da Bíblia, mensagens, busca, favoritos e última leitura
- `src/data/biblia/`: Bíblia Livre, um arquivo por livro (gerado por `scripts/gerar-biblia.mjs`)
- `assets/images/`: foto principal e ícones
