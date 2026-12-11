# Pocket Token Scanner (Seeker Android + Proxy Vercel)

> **Data by CoinGecko API** | Hackathon Long Tail (CoinGecko API x Superteam Solana)

## Descricao
App Android nativo (Expo/React Native + Solana Mobile Wallet Adapter) conectado a um backend proxy na Vercel para proteger a COINGECKO_API_KEY fora do APK.

## O que e novo desde 01/12/2026
- Projeto criado integralmente para o Hackathon Long Tail (janela 01/12/2026 a 15/12/2026).

## How CoinGecko API is used
Backend proxy na Vercel consome /onchain/simple/networks/solana/token_price/{addrs} com x-cg-pro-api-key segura no servidor.

## How Solana is used
Conexao nativa de carteira via Mobile Wallet Adapter (MWA) / Seeker Connect + leitura de tokens SPL.

## Setup local
1. Copie `.env.example` para `.env.local` e preencha `COINGECKO_API_KEY`.
2. Instale dependencias: `npm install`
3. Rode localmente: `npm run dev`
