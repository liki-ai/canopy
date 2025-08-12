export const metadata = {
  title: 'Canopy – Automated CRM for Marketing',
  description: 'Canopy is a lightweight, automated CRM built for marketing teams.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
