# Poker dos Amigos ♠

🇺🇸 [English](#english) · 🇧🇷 [Português](#português)

**🔗 Live / No ar: https://poker-dos-amigos-app.vercel.app**

---

## English

Blind timer and tournament manager for the **Poker dos Amigos** table: a website and an installable app (PWA).

### What it does

- **Blind timer** with an editable structure, breaks, a bell sound when the level changes, a 1-minute warning, fullscreen and keep-screen-on
- **Structure generator**: set the players and the length, and it builds the blinds
- **Expected end time** and a **heads-up** highlight when 2 players are left
- **Players**: buy-in, rebuy and add-on (with rules and limits), eliminations and standings
- **Who put the most in the pot** table on the timer screen
- **Multiple tables**: draw tables and seats, draw the button per table, and alerts to balance or merge tables
- **Pot and payouts** with a house fee and a percentage per place
- **Settle-up** at the end of the tournament, with a Pix QR code (no fixed amount)
- **Live table**: one phone broadcasts and the others follow with a code or QR code, plus a **TV mode**
- **History** of tournaments, saved structures and backup by code
- **Portuguese and English** (PT/EN buttons)
- **Extras**: hand rankings and a decision timer (optional)

### Structure

| File | Purpose |
|---|---|
| `index.html`, `styles.css`, `app.js` | The app (plain HTML/CSS/JS, no build step) |
| `i18n.js` | English translations (the texts are written in Portuguese) |
| `migrate.js` | Moves saved data from the old address (sushis-poker.vercel.app) to the new one |
| `sounds/` | Level-change sound (opening bell from Pixabay, free license) |
| `sw.js`, `manifest.json`, `icons/` | PWA: works offline and installs on your phone |
| `api/mesa.js` | Vercel serverless function for the live table (uses Upstash Redis) |
| `vendor/qrcode.js` | QR code library ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT) |
| `serve.js` | Local test server (not deployed) |

### Run locally

```bash
node serve.js
```

Open http://localhost:8080. The live table works locally with an in-memory store.

### Deploy

The repository is connected to Vercel: **every `git push` to `main` deploys the site automatically**.
You can also deploy by hand:

```bash
npx vercel deploy --prod
```

The live table needs an **Upstash Redis** database connected to the Vercel project (`KV_REST_API_URL` and `KV_REST_API_TOKEN` variables).
When you change app files, bump the cache version in `sw.js` so phones get the update.

---

## Português

Timer de blinds e controle de torneio da mesa **Poker dos Amigos**: site e app instalável (PWA).

### O que faz

- **Timer de blinds** com estrutura editável, intervalos, sino na troca de nível, aviso de 1 minuto, tela cheia e tela sempre ligada
- **Gerador de estrutura**: você diz os jogadores e a duração, e ele monta os blinds
- **Previsão de término** e destaque de **mão a mão** quando sobram 2 jogadores
- **Jogadores**: buy-in, rebuy e add-on (com regras e limites), eliminações e classificação
- Tabela **"Quem mais colocou no pote"** na tela do timer
- **Várias mesas**: sorteio de mesas e lugares, sorteio do botão por mesa e avisos para equilibrar ou juntar mesas
- **Pote e premiação** com taxa da casa e porcentagem por lugar
- **Acerto de contas** no fim do torneio, com QR Code Pix (sem valor definido)
- **Mesa ao vivo**: um celular transmite e os outros acompanham pelo código ou QR Code, além do **modo TV**
- **Histórico** de torneios, estruturas salvas e backup por código
- **Português e inglês** (botões PT/EN)
- **Extras**: ranking de mãos e cronômetro de decisão (opcional)

### Estrutura

| Arquivo | Para quê |
|---|---|
| `index.html`, `styles.css`, `app.js` | O app (HTML/CSS/JS puro, sem build) |
| `i18n.js` | Traduções para o inglês (os textos são escritos em português) |
| `migrate.js` | Leva os dados salvos do endereço antigo (sushis-poker.vercel.app) para o novo |
| `sounds/` | Som da troca de nível (sino "opening bell" do Pixabay, licença livre) |
| `sw.js`, `manifest.json`, `icons/` | PWA: funcionar offline e instalar no celular |
| `api/mesa.js` | Função serverless da Vercel da mesa ao vivo (usa Upstash Redis) |
| `vendor/qrcode.js` | Biblioteca de QR Code ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT) |
| `serve.js` | Servidor local para testes (não vai para o site) |

### Rodar localmente

```bash
node serve.js
```

Abra http://localhost:8080. A mesa ao vivo funciona localmente com um banco em memória.

### Publicar

O repositório está ligado à Vercel: **todo envio (`git push`) para a branch `main` publica o site sozinho**.
Também dá para publicar na mão:

```bash
npx vercel deploy --prod
```

A mesa ao vivo precisa do banco **Upstash Redis** conectado ao projeto na Vercel (variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN`).
Ao alterar arquivos do app, aumente a versão do cache em `sw.js` para os celulares receberem a atualização.
