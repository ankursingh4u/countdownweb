import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.jpg"
                alt="Countdown Timer Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="font-bold text-xl text-white">Countdown Timer</span>
            </Link>
            <p className="text-sm text-gray-500">
              Create urgency and boost sales with powerful countdown timers for your Shopify store.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wide mb-5">
              Product
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="#features" className="text-sm text-gray-400 hover:text-emerald-500 transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-sm text-gray-400 hover:text-emerald-500 transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#demo" className="text-sm text-gray-400 hover:text-emerald-500 transition-colors">
                  Demo
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-sm text-gray-400 hover:text-emerald-500 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wide mb-5">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy" className="text-sm text-gray-400 hover:text-emerald-500 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-gray-400 hover:text-emerald-500 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wide mb-5">
              Support
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:support@laparenza.com"
                  className="text-sm text-gray-400 hover:text-emerald-500 transition-colors"
                >
                  support@laparenza.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Countdown Timer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
