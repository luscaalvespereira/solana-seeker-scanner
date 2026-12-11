import React from 'react';

export const metadata = {
  title: 'SeekerLens — Pocket Token Scanner for Solana Mobile',
  description: 'Data by CoinGecko API on Solana',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, backgroundColor: '#0B0F17', color: '#F3F4F6', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
