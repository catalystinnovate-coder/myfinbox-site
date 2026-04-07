import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service — FinBox',
}

const EFFECTIVE = '1 January 2026'
const COMPANY = 'Novus Labs (Catalyst Innovation Solutions)'

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main className="pt-28 pb-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-medium mb-6 hover:underline" style={{ color: '#EA580C' }}>
              ← Back to home
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-3" style={{ color: '#1c1917', letterSpacing: '-0.02em' }}>Terms of Service</h1>
            <p className="text-sm" style={{ color: '#78716c' }}>Effective date: {EFFECTIVE}</p>
          </div>

          <div className="prose prose-stone max-w-none space-y-8 text-sm leading-relaxed" style={{ color: '#44403c' }}>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>1. Acceptance of Terms</h2>
              <p>
                By accessing or using FinBox ("the Service"), operated by {COMPANY} ("we", "us", or "our"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not access or use the Service.
              </p>
              <p className="mt-3">
                These Terms constitute a legally binding agreement between you and {COMPANY}, a company registered in South Africa. By creating an account or using any part of the Service, you confirm that you are at least 18 years old and legally capable of entering into a binding agreement.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>2. Use of Service</h2>
              <p>FinBox provides a financial document management platform that allows users to capture, organise, and export financial records including invoices, receipts, and business travel logs.</p>
              <p className="mt-3">You agree to use the Service only for lawful purposes and in accordance with these Terms. You must not:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Use the Service for any unlawful or fraudulent purpose</li>
                <li>Upload content that infringes any third-party rights</li>
                <li>Attempt to gain unauthorised access to any part of the Service</li>
                <li>Interfere with or disrupt the integrity or performance of the Service</li>
                <li>Reverse-engineer, decompile, or disassemble any part of the Service</li>
                <li>Resell or sublicense access to the Service without our written consent</li>
              </ul>
              <p className="mt-3">
                We reserve the right to modify, suspend, or discontinue the Service at any time, with or without notice. We will endeavour to provide reasonable notice for significant changes.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>3. User Data</h2>
              <p>
                You retain full ownership of all data you upload to the Service ("User Data"). By uploading User Data, you grant us a limited, non-exclusive licence to process, store, and display your data solely for the purpose of providing the Service.
              </p>
              <p className="mt-3">
                We do not sell your data to third parties. We process your data in accordance with our <Link href="/privacy" className="underline" style={{ color: '#EA580C' }}>Privacy Policy</Link> and in compliance with the Protection of Personal Information Act, 4 of 2013 (POPIA).
              </p>
              <p className="mt-3">
                You are responsible for ensuring that any data you upload complies with applicable laws and does not infringe the rights of any third party. You represent and warrant that you have the right to upload and process all User Data through the Service.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>4. Payments and Refunds</h2>
              <p>
                FinBox offers both free and paid subscription plans. Paid plans are billed monthly or annually, as specified at the time of purchase. All prices are displayed in South African Rand (ZAR) and are inclusive of VAT where applicable.
              </p>
              <p className="mt-3">
                Payments are processed securely via PayFast. We do not store your payment card details. Subscriptions automatically renew at the end of each billing period unless cancelled before the renewal date.
              </p>
              <p className="mt-3">
                <strong>Refund policy:</strong> We offer a 7-day money-back guarantee on first-time paid plan purchases. Requests must be made within 7 days of the initial charge to <a href="mailto:support@myfinbox.co" className="underline" style={{ color: '#EA580C' }}>support@myfinbox.co</a>. Refunds are not provided for partial subscription periods or for subsequent billing cycles.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>5. Termination</h2>
              <p>
                You may cancel your account at any time by contacting <a href="mailto:support@myfinbox.co" className="underline" style={{ color: '#EA580C' }}>support@myfinbox.co</a> or via the account deletion option in your settings. Upon cancellation, your access to paid features will continue until the end of the current billing period.
              </p>
              <p className="mt-3">
                We reserve the right to suspend or terminate your account immediately if you breach these Terms, engage in conduct harmful to other users, or engage in conduct harmful to {COMPANY}. In such cases, no refund will be provided.
              </p>
              <p className="mt-3">
                Upon termination, you may request a data export within 30 days. After 30 days, your data may be permanently deleted in accordance with our data retention policy.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>6. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by South African law, {COMPANY} shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of the Service, including but not limited to loss of data, loss of revenue, or loss of business opportunity.
              </p>
              <p className="mt-3">
                Our total liability to you for any claim arising out of or relating to these Terms or the Service shall not exceed the total amount paid by you to us in the 12 months preceding the claim.
              </p>
              <p className="mt-3">
                The Service is provided "as is" without warranties of any kind, express or implied. We do not warrant that the Service will be uninterrupted, error-free, or completely secure, although we take reasonable measures to ensure reliability and security.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>7. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the Republic of South Africa. Any dispute arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the South African courts.
              </p>
              <p className="mt-3">
                If any provision of these Terms is found to be invalid or unenforceable, that provision shall be modified to the minimum extent necessary to make it enforceable, and the remaining provisions shall continue in full force and effect.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>8. Changes to These Terms</h2>
              <p>
                We reserve the right to update these Terms at any time. We will notify users of material changes via email or a prominent notice on the Service. Continued use of the Service after changes take effect constitutes your acceptance of the updated Terms.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold mb-2" style={{ color: '#1c1917' }}>9. Contact</h2>
              <p>
                For any questions about these Terms, please contact us at{' '}
                <a href="mailto:support@myfinbox.co" className="underline" style={{ color: '#EA580C' }}>support@myfinbox.co</a>.
              </p>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
