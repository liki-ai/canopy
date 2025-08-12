import Image from 'next/image';

export default function Page() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0b0f14', color: '#e6f0ff' }}>
      <div style={{ maxWidth: 960, padding: '48px 24px' }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M4 12c0-4.418 3.582-8 8-8 1.99 0 3.81.732 5.197 1.939L12 21 6.803 7.939A7.963 7.963 0 0 1 12 4" stroke="#6cc6ff" strokeWidth="1.5"/>
          </svg>
          <strong style={{ fontSize: 22, letterSpacing: 0.3 }}>Canopy</strong>
        </header>

        <h1 style={{ fontSize: 48, lineHeight: 1.05, margin: 0, letterSpacing: -0.5 }}>
          Automated CRM for Marketing
        </h1>
        <p style={{ fontSize: 18, opacity: 0.9, marginTop: 16, maxWidth: 720 }}>
          Capture leads from Meta forms in real time, route them to your pipeline, and trigger campaigns—without glue code.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginTop: 32 }}>
          {[
            ['Real‑time Webhooks', 'Instant ingestion from Facebook & Instagram lead forms.'],
            ['No‑code Triggers', 'Send emails, assign owners, notify Slack.'],
            ['GDPR‑Ready', 'Store raw payloads and audit trails safely.'],
            ['API‑First', 'Clean REST API with idempotent writes.']
          ].map(([title, desc]) => (
            <div key={title} style={{ background: '#0f1520', border: '1px solid #1c2736', borderRadius: 16, padding: 16 }}>
              <h3 style={{ margin: '4px 0 8px', fontSize: 16 }}>{title}</h3>
              <p style={{ margin: 0, fontSize: 14, opacity: 0.85 }}>{desc}</p>
            </div>
          ))}
        </div>

        <section aria-label="How it works" style={{ marginTop: 40 }}>
          <h2 style={{ fontSize: 20, marginBottom: 8 }}>Connect in 3 steps</h2>
          <ol style={{ lineHeight: 1.6, opacity: 0.95 }}>
            <li>In Meta for Developers, add <b>Webhooks</b> to your app and request <code>leads_retrieval</code> + <code>pages_manage_metadata</code>.</li>
            <li>Set your Callback URL to <code>https://your-vercel-domain/app/api/meta/webhook</code> and use your verify token.</li>
            <li>Subscribe the Page to <code>leadgen</code> events and watch leads flow into Canopy.</li>
          </ol>
        </section>

        <footer style={{ marginTop: 48, opacity: 0.6, fontSize: 12 }}>
          © {new Date().getFullYear()} Canopy. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
