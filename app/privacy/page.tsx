import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — FinBox',
}

const EFFECTIVE = '1 January 2026'
const COMPANY = 'Novus Labs (Catalyst Innovation Solutions)'

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="pt-28 pb-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-10">
            <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-medium mb-6 hover:underline" style={{ color: '#EA580C' }}>
              ← Back to home
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-3" style={{ color: '#1c1917', letterSpacing: '-0.02em' }}>Privacy Policy</h1>
            <p className="text-sm" style={{ color: '#78716c' }}>Effective date: {EFFECTIVE}</p>
          </div>

          <div className="space-y-8 text-sm leading-relaxed" style={{ color: '#44403c' }}>

            <div className="rounded-xl p-5" style={{ background: '#fff7ed', border: '1px solid #fed7aa' }}>
              <p className="text-xs font-semibold mb-1" style={{ color: '#EA580C' }}>POPIA Compliance Notice</p>
              <p className="text-xs" style={{ color: '#78716c' }}>
                This Privacy Policy is written in compliance with the Protection of Personal Information Act, 4 of 2013 (POPIA). As a South African business, we are committed to protecting your personal information and upholding your rights as a data subject.
              </p>
            </div>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>1. Who We Are</h2>
              <p>
                FinBox is operated by {COMPANY} ("we", "us", "our"), a company registered in South Africa. We act as the Responsible Party for your personal information as defined under POPIA.
              </p>
              <p className="mt-3">
                Our Information Officer can be contacted at <a href="mailto:support@myfinbox.co" className="underline" style={{ color: '#EA580C' }}>support@myfinbox.co</a>.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>2. What We Collect</h2>
              <p>We collect the following categories of personal information:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                <li><strong>Account information:</strong> Name, email address, and password (stored as a secure hash).</li>
                <li><strong>Financial documents:</strong> Invoices, receipts, slips, and bank statements that you upload. These may contain personal or business financial information.</li>
                <li><strong>Business travel data:</strong> Odometer readings, trip routes, dates, and business purposes entered into the logbook feature.</li>
                <li><strong>Subscription and payment data:</strong> Billing history and plan information. We do not store payment card details — these are handled by PayFast.</li>
                <li><strong>Usage data:</strong> Information about how you use the Service, including page views, feature usage, and error logs, for the purpose of improving the Service.</li>
                <li><strong>Communications:</strong> Emails you send to our support team.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>3. How We Use Your Information</h2>
              <p>We process your personal information for the following lawful purposes:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                <li>To provide, maintain, and improve the FinBox Service</li>
                <li>To authenticate you and maintain the security of your account</li>
                <li>To process subscription payments and manage billing</li>
                <li>To send you transactional emails (receipts, document notifications, renewal reminders)</li>
                <li>To respond to your support requests</li>
                <li>To comply with our legal obligations under South African law</li>
                <li>To generate aggregate, anonymised analytics about Service usage</li>
              </ul>
              <p className="mt-3">
                We will not use your personal information for direct marketing without your explicit consent, and you may opt out at any time.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>4. Data Storage and Security</h2>
              <p>
                Your data is stored on Supabase infrastructure, hosted on AWS servers located in the European Union (eu-west-1 region). While this is outside South Africa, Supabase maintains appropriate safeguards consistent with POPIA's cross-border transfer requirements.
              </p>
              <p className="mt-3">
                We implement the following security measures to protect your data:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                <li>All data is encrypted in transit using TLS 1.2+</li>
                <li>All data is encrypted at rest using AES-256</li>
                <li>Row-level security (RLS) ensures your data is logically isolated from other users</li>
                <li>Passwords are never stored in plain text — they are hashed using bcrypt</li>
                <li>Access to production data is restricted to authorised personnel only</li>
              </ul>
              <p className="mt-3">
                Despite our best efforts, no system is completely secure. If you become aware of any security vulnerability, please report it immediately to <a href="mailto:support@myfinbox.co" className="underline" style={{ color: '#EA580C' }}>support@myfinbox.co</a>.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>5. Third-Party Services</h2>
              <p>We use the following sub-processors to operate the Service:</p>
              <div className="mt-3 space-y-3">
                {[
                  { name: 'Supabase', purpose: 'Database, authentication, and file storage. Your account data and documents are stored on Supabase.', link: 'https://supabase.com/privacy' },
                  { name: 'Resend', purpose: 'Transactional email delivery. Used to send you account notifications, receipt confirmations, and renewal reminders.', link: 'https://resend.com/privacy' },
                  { name: 'PayFast', purpose: 'Payment processing for paid subscriptions. PayFast handles all card data and is PCI-DSS compliant. We never see your card details.', link: 'https://www.payfast.co.za/privacy-policy' },
                  { name: 'Vercel', purpose: 'Hosting and deployment infrastructure for the FinBox web application.', link: 'https://vercel.com/legal/privacy-policy' },
                  { name: 'Google', purpose: 'Gmail integration (optional). Only activated if you explicitly connect your Gmail account. We only read emails you authorise.', link: 'https://policies.google.com/privacy' },
                ].map((s) => (
                  <div key={s.name} className="rounded-lg p-4" style={{ background: '#fafaf8', border: '1px solid #e8e6e1' }}>
                    <p className="font-semibold text-xs mb-1" style={{ color: '#1c1917' }}>{s.name}</p>
                    <p className="text-xs mb-1" style={{ color: '#78716c' }}>{s.purpose}</p>
                    <a href={s.link} target="_blank" rel="noopener noreferrer" className="text-xs underline" style={{ color: '#EA580C' }}>Privacy Policy →</a>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>6. Your Rights Under POPIA</h2>
              <p>As a data subject under POPIA, you have the following rights:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1.5">
                <li><strong>Right of access:</strong> You may request a copy of the personal information we hold about you.</li>
                <li><strong>Right to correction:</strong> You may request that we correct inaccurate or incomplete personal information.</li>
                <li><strong>Right to deletion:</strong> You may request that we delete your personal information, subject to our legal obligations to retain certain records.</li>
                <li><strong>Right to object:</strong> You may object to the processing of your personal information in certain circumstances.</li>
                <li><strong>Right to data portability:</strong> You may request an export of your data in a structured, machine-readable format.</li>
                <li><strong>Right to lodge a complaint:</strong> You may lodge a complaint with the Information Regulator of South Africa at <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: '#EA580C' }}>inforegulator.org.za</a>.</li>
              </ul>
              <p className="mt-3">
                To exercise any of these rights, email us at <a href="mailto:support@myfinbox.co" className="underline" style={{ color: '#EA580C' }}>support@myfinbox.co</a>. We will respond within 30 days as required by POPIA.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>7. Data Retention</h2>
              <p>
                We retain your personal information for as long as your account is active, plus a period of 12 months following account closure (to allow for tax and legal compliance requirements). Financial documents you upload may need to be retained for longer periods in accordance with SARS requirements — we will advise you accordingly.
              </p>
              <p className="mt-3">
                You may request earlier deletion of your data by contacting us. We will honour such requests unless we are legally required to retain the information.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>8. Cookies</h2>
              <p>
                FinBox uses essential session cookies only — these are required for authentication and to keep you logged in. We do not use advertising or tracking cookies. We do not use Google Analytics or any third-party analytics that track you across websites.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>9. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Material changes will be communicated via email or a prominent notice on the Service. Continued use of the Service after changes take effect constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>10. Contact</h2>
              <p>
                For any privacy-related queries or to exercise your rights under POPIA, contact our Information Officer at:
              </p>
              <div className="mt-3 rounded-lg p-4" style={{ background: '#fafaf8', border: '1px solid #e8e6e1' }}>
                <p className="font-semibold text-xs" style={{ color: '#1c1917' }}>{COMPANY}</p>
                <p className="text-xs mt-1" style={{ color: '#78716c' }}>Email: <a href="mailto:support@myfinbox.co" className="underline" style={{ color: '#EA580C' }}>support@myfinbox.co</a></p>
              </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
