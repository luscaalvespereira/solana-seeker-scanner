# Arquitetura, Pipeline, Framework e Organograma — Pocket Token Scanner (Seeker Android + Proxy Vercel)

## Pipeline de Dados
`App Android (MWA + QR) -> Backend Proxy Vercel (/api/mobile-token) -> CoinGecko Pro API -> Resposta Segura ao APK`

## Framework / Stack
- Expo / React Native (Android APK) + Solana MWA + Vercel Serverless Proxy
- Seguranca: `ENV_ONLY` (chave nunca versionada no repositorio)

## Organograma do Sistema
```mermaid
flowchart TD
  U["Usuario / Juiz"] --> UI["Interface / App (solana-seeker-scanner)"]
  UI --> API["Backend / Route Handler"]
  API --> CG["CoinGecko Pro API (Solana On-Chain)"]
  API --> SOL["Rede Solana (SPL / Pools / MWA)"]
  CG --> UI
```
