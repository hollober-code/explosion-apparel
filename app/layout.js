import './globals.css';

export const metadata = {
  title: 'Explosion Apparel - Katalog UMKM',
  description: 'Tugas Cloud Computing PaaS Vercel',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}