import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: '#1c1917', color: '#a8a29e' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#EA580C' }}>
                <span className="text-white font-black text-sm">F</span>
              </div>
              <span className="text-base font-bold text-white">FinBox</span>
            </div>
            <p className="text-sm max-w-xs" style={{ color: '#78716c' }}>
              The financial inbox for modern SA businesses. Built for SARS, not HMRC.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#57534e' }}>Product</p>
              <div className="space-y-2">
                <a href="#features" className="block text-sm transition-colors hover:text-white" style={{ color: '#78716c' }}>Features</a>
                <a href="#pricing" className="block text-sm transition-colors hover:text-white" style={{ color: '#78716c' }}>Pricing</a>
                <a href="#faq" className="block text-sm transition-colors hover:text-white" style={{ color: '#78716c' }}>FAQ</a>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#57534e' }}>Legal</p>
              <div className="space-y-2">
                <Link href="/terms" className="block text-sm transition-colors hover:text-white" style={{ color: '#78716c' }}>Terms of Service</Link>
                <Link href="/privacy" className="block text-sm transition-colors hover:text-white" style={{ color: '#78716c' }}>Privacy Policy</Link>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#57534e' }}>Support</p>
              <div className="space-y-2">
                <a href="mailto:support@myfinbox.co" className="block text-sm transition-colors hover:text-white" style={{ color: '#78716c' }}>support@myfinbox.co</a>
                <a href="https://app.myfinbox.co" className="block text-sm transition-colors hover:text-white" style={{ color: '#78716c' }}>Go to App</a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: '1px solid #292524' }}>
          <p className="text-xs" style={{ color: '#57534e' }}>
            © 2026 Novus Labs (Catalyst Innovation Solutions). All rights reserved.
          </p>
          <p className="text-xs" style={{ color: '#57534e' }}>
            Made in South Africa 🇿🇦
          </p>
        </div>
      </div>
    </footer>
  )
}
