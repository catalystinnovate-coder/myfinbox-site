import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import WaitlistForm from '@/components/WaitlistForm'

const features = [
  { icon: '🧾', title: 'AI-Powered Receipt Scanning', desc: 'Snap a photo and let our OCR extract the vendor, amount, date, and category automatically. No more manual data entry.' },
  { icon: '🚗', title: 'SARS-Compliant Travel Logbook', desc: 'Log business kilometres effortlessly. FinBox generates a SARS-compliant logbook with the correct per-km tax rates for your tax year.' },
  { icon: '🔗', title: 'QuickBooks, Xero & Sage', desc: 'Connect your accounting software in one click. Your documents and expenses sync automatically — no CSV uploads required.' },
  { icon: '👔', title: 'Accountant Portal', desc: 'Invite your accountant with a secure link. They get read-only access to your documents, exports, and financial statements.' },
  { icon: '📧', title: 'Gmail Import', desc: 'Connect Gmail and FinBox automatically captures invoices and receipts from your inbox — so nothing gets missed.' },
  { icon: '📦', title: 'PDF & ZIP Export for Tax Season', desc: 'One-click export of all your documents as a structured PDF or ZIP file, ready to hand to SARS or your accountant.' },
]

const plans = [
  { name: 'Free', price: 'R0', period: 'forever', desc: 'For individuals just getting started.', features: ['Up to 25 documents/month', 'Receipt scanning', 'Basic export', 'Email support'], popular: false },
  { name: 'Starter', price: 'R199', period: '/month', desc: 'For freelancers and sole traders.', features: ['Unlimited documents', 'Gmail import', 'CSV & PDF export', 'Subscription tracking', 'Email support'], popular: false },
  { name: 'Pro', price: 'R449', period: '/month', desc: 'For growing businesses.', features: ['Everything in Starter', 'SARS logbook', 'Accountant portal', 'Travel rate calculations', 'Priority support'], popular: true },
  { name: 'Business', price: 'R799', period: '/month', desc: 'For teams and established businesses.', features: ['Everything in Pro', 'QuickBooks, Xero & Sage', 'Multi-user access', 'Advanced analytics', 'Dedicated support'], popular: false },
]

const faqs = [
  { q: 'Is FinBox free?', a: 'Yes — FinBox has a free plan that lets you capture and organise up to 25 documents per month. Paid plans unlock unlimited documents, Gmail import, logbook, accountant access, and integrations.' },
  { q: 'Is it built for South Africa?', a: 'Absolutely. FinBox is built from the ground up for South African businesses — with SARS-compliant logbook calculations, ZAR currency support, POPIA-compliant data handling, and SA tax year logic (March–February).' },
  { q: 'What accounting software does it connect to?', a: 'FinBox integrates with QuickBooks, Xero, and Sage. More integrations are on the roadmap. You can also export structured CSVs and ZIPs compatible with any accounting tool.' },
  { q: 'When will FinBox launch?', a: "FinBox is currently in early access. Join the waitlist below and you'll be among the first to get access, plus an exclusive launch discount." },
  { q: 'Is my financial data secure?', a: 'Yes. All data is encrypted in transit and at rest. FinBox is hosted on Supabase infrastructure with row-level security, meaning your data is completely isolated from other users. We are POPIA-compliant.' },
]

function FAQ({ q, a }: { q: string; a: string }) {
  return (
    <details className="group rounded-xl overflow-hidden" style={{ border: '1px solid #e8e6e1', background: '#ffffff' }}>
      <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer list-none select-none">
        <span className="text-sm font-semibold" style={{ color: '#1c1917' }}>{q}</span>
        <svg className="w-4 h-4 shrink-0 transition-transform group-open:rotate-180" style={{ color: '#78716c' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="px-6 pb-5"><p className="text-sm leading-relaxed" style={{ color: '#78716c' }}>{a}</p></div>
    </details>
  )
}

export default function HomePage() {
  return (
    <>
      <Nav />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 text-center" style={{ background: 'linear-gradient(to bottom, #fff7ed 0%, #FAFAF8 60%)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6" style={{ background: '#fff7ed', color: '#EA580C', border: '1px solid #fed7aa' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse inline-block" />
            Now in early access — join 500+ businesses on the waitlist
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6" style={{ color: '#1c1917', letterSpacing: '-0.02em' }}>
            The financial inbox for<br /><span style={{ color: '#EA580C' }}>modern SA businesses</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed" style={{ color: '#78716c' }}>
            Capture invoices, receipts and slips. Log business travel. Connect your accounting software. All in one place — built for SARS, not HMRC.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <a href="https://app.myfinbox.co" className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90" style={{ background: '#EA580C', boxShadow: '0 4px 14px rgba(234,88,12,0.35)' }}>
              Get Started Free
            </a>
            <a href="#how-it-works" className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-semibold transition-all hover:bg-stone-100" style={{ border: '1.5px solid #e8e6e1', background: '#ffffff', color: '#44403c' }}>
              See how it works →
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {[{ icon: '✅', text: '500+ businesses on waitlist' }, { icon: '🌍', text: 'Built for SA & global markets' }, { icon: '🆓', text: 'Free to start' }, { icon: '📋', text: 'SARS-compliant logbook' }].map((t) => (
              <div key={t.text} className="flex items-center gap-2">
                <span>{t.icon}</span>
                <span className="text-xs font-medium" style={{ color: '#78716c' }}>{t.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6" style={{ background: '#FAFAF8' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#EA580C' }}>Features</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4" style={{ color: '#1c1917', letterSpacing: '-0.02em' }}>Everything your business finances need</h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#78716c' }}>FinBox replaces the spreadsheet, the shoebox of receipts, and the frantic tax-season scramble.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl p-6" style={{ background: '#ffffff', border: '1px solid #f0efed', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4" style={{ background: '#fff7ed' }}>{f.icon}</div>
                <h3 className="text-sm font-bold mb-2" style={{ color: '#1c1917' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#78716c' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6" style={{ background: '#f5f4f1' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#EA580C' }}>How it works</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4" style={{ color: '#1c1917', letterSpacing: '-0.02em' }}>Three steps to financial clarity</h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#78716c' }}>From first receipt to tax submission — FinBox has every step covered.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Capture', desc: 'Upload or photograph receipts, invoices, and slips. Gmail import grabs them automatically. Our AI extracts all the key details instantly.', icon: '📸' },
              { step: '02', title: 'Organise', desc: 'Documents are automatically categorised. Track subscriptions, log business travel, and keep your financial records in perfect order.', icon: '📂' },
              { step: '03', title: 'Export', desc: 'One click to generate a SARS-ready PDF, a structured ZIP, or sync directly to QuickBooks, Xero, or Sage. Tax season sorted.', icon: '📤' },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl p-6 text-center" style={{ background: '#ffffff', border: '1px solid #e8e6e1', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mx-auto mb-4" style={{ background: '#fff7ed' }}>{s.icon}</div>
                <div className="text-xs font-bold mb-1" style={{ color: '#EA580C' }}>{s.step}</div>
                <h3 className="text-lg font-bold mb-2" style={{ color: '#1c1917' }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#78716c' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6" style={{ background: '#FAFAF8' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#EA580C' }}>Pricing</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4" style={{ color: '#1c1917', letterSpacing: '-0.02em' }}>Simple, transparent pricing</h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#78716c' }}>Start free, upgrade when you need more. No hidden fees, no lock-in.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {plans.map((p) => (
              <div key={p.name} className="rounded-2xl p-6 flex flex-col relative" style={{ background: p.popular ? '#1c1917' : '#ffffff', border: p.popular ? 'none' : '1px solid #e8e6e1', boxShadow: p.popular ? '0 8px 32px rgba(0,0,0,0.2)' : '0 1px 3px rgba(0,0,0,0.06)' }}>
                {p.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: '#EA580C' }}>Most popular</div>}
                <div className="mb-5">
                  <p className="text-sm font-semibold mb-1" style={{ color: p.popular ? '#a8a29e' : '#78716c' }}>{p.name}</p>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-extrabold" style={{ color: p.popular ? '#ffffff' : '#1c1917' }}>{p.price}</span>
                    <span className="text-sm" style={{ color: p.popular ? '#78716c' : '#a8a29e' }}>{p.period}</span>
                  </div>
                  <p className="text-xs" style={{ color: p.popular ? '#78716c' : '#a8a29e' }}>{p.desc}</p>
                </div>
                <ul className="space-y-2.5 mb-7 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <svg className="w-4 h-4 mt-0.5 shrink-0" style={{ color: '#EA580C' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                      <span className="text-xs" style={{ color: p.popular ? '#d6d3d1' : '#44403c' }}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="https://app.myfinbox.co/signup" className="block text-center py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90" style={{ background: p.popular ? '#EA580C' : '#f5f4f1', color: p.popular ? '#ffffff' : '#1c1917' }}>
                  Get started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-20 px-4 sm:px-6" style={{ background: '#1c1917' }}>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#EA580C' }}>Early Access</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 text-white" style={{ letterSpacing: '-0.02em' }}>Join the waitlist</h2>
          <p className="text-base mb-8" style={{ color: '#78716c' }}>Be first to access FinBox and get an exclusive launch discount. No spam — ever.</p>
          <WaitlistForm />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 sm:px-6" style={{ background: '#FAFAF8' }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#EA580C' }}>FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ color: '#1c1917', letterSpacing: '-0.02em' }}>Questions answered</h2>
          </div>
          <div className="space-y-3">{faqs.map((f) => <FAQ key={f.q} {...f} />)}</div>
        </div>
      </section>

      <Footer />
    </>
  )
}
