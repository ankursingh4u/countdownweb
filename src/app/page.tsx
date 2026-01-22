import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="pt-36 pb-20 bg-gradient-to-b from-gray-100 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Create Urgency.{" "}
                <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                  Boost Sales.
                </span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
                Add powerful countdown timers to your Shopify store and watch your conversion rates soar. Create FOMO that drives customers to buy now.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <Link
                  href="https://apps.shopify.com/"
                  target="_blank"
                  className="bg-emerald-500 text-white px-8 py-4 rounded-lg font-semibold text-base hover:bg-emerald-600 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/40"
                >
                  Start Free Trial
                </Link>
                <Link
                  href="#demo"
                  className="bg-white text-gray-800 px-8 py-4 rounded-lg font-semibold text-base border-2 border-gray-200 hover:border-emerald-500 hover:text-emerald-500 transition-colors"
                >
                  See Demo
                </Link>
              </div>
              <div className="flex flex-col sm:flex-row gap-8 sm:gap-10 justify-center lg:justify-start">
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">10,000+</div>
                  <div className="text-sm text-gray-500">Active Stores</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">35%</div>
                  <div className="text-sm text-gray-500">Avg. Conversion Increase</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">4.9/5</div>
                  <div className="text-sm text-gray-500">App Rating</div>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <Image
                src="/demo.jpg"
                alt="Countdown Timer Demo"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Create Urgency
            </h2>
            <p className="text-lg text-gray-600">
              Powerful features designed to boost your sales and conversions
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-white border border-gray-200 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/10 hover:-translate-y-1 transition-all"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-gray-100 rounded-xl mb-5 text-emerald-500">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              See It In Action
            </h2>
            <p className="text-lg text-gray-600">
              Multiple styles to fit any store design and campaign
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {demos.map((demo, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 hover:shadow-xl transition-all"
              >
                <Image
                  src={demo.image}
                  alt={demo.title}
                  width={400}
                  height={220}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{demo.title}</h3>
                  <p className="text-sm text-gray-600">{demo.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Completely Free
            </h2>
            <p className="text-lg text-gray-600">
              All features included at no cost. No hidden fees, no credit card required.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="bg-white border-2 border-emerald-500 rounded-3xl p-10 text-center max-w-md w-full relative shadow-xl shadow-emerald-500/20">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-5 py-1.5 rounded-full text-sm font-semibold">
                100% Free
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Free Forever</h3>
              <div className="text-5xl font-extrabold text-gray-900 mb-8">$0</div>
              <ul className="text-left space-y-4 mb-8">
                {pricingFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-600 border-b border-gray-100 pb-3">
                    <span className="text-emerald-500 font-semibold mr-3">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="https://apps.shopify.com/"
                target="_blank"
                className="block w-full bg-emerald-500 text-white px-8 py-4 rounded-lg font-semibold text-base hover:bg-emerald-600 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/40"
              >
                Install Free Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">Got questions? We&apos;ve got answers</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-7 rounded-xl border border-gray-200"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-900 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Boost Your Sales?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Join thousands of Shopify merchants who are increasing their conversions with Countdown Timer.
          </p>
          <Link
            href="https://apps.shopify.com/"
            target="_blank"
            className="inline-block bg-emerald-500 text-white px-8 py-4 rounded-lg font-semibold text-base hover:bg-emerald-600 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/40"
          >
            Install Free Now
          </Link>
        </div>
      </section>
    </main>
  );
}

const features = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
    title: "Multiple Display Styles",
    description: "Choose from corner popups, top bars, floating widgets, or embed directly on product pages.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Real-Time Countdown",
    description: "Accurate, real-time countdown that syncs across all devices and sessions.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    title: "Full Customization",
    description: "Customize colors, fonts, messages, and styles to match your brand perfectly.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
    title: "Easy Integration",
    description: "One-click installation. No coding required. Works with all Shopify themes.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    title: "Schedule Campaigns",
    description: "Set start and end dates for your sales. Timers appear and disappear automatically.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: "Boost Conversions",
    description: "Create urgency that drives customers to complete purchases before time runs out.",
  },
];

const demos = [
  {
    image: "/demo.jpg",
    title: "Corner Popup",
    description: "Eye-catching corner widget that stays visible while customers browse.",
  },
  {
    image: "/demo2.jpg",
    title: "Announcement Bar",
    description: "Prominent top bar that announces sales and creates immediate urgency.",
  },
  {
    image: "/demo3.jpg",
    title: "Floating Widget",
    description: "Bold floating timer that grabs attention without blocking content.",
  },
];

const pricingFeatures = [
  "Unlimited Timers",
  "All Display Styles",
  "Full Customization",
  "Schedule Campaigns",
  "All Timer Positions",
  "Email Support",
  "No Branding",
  "Works with All Themes",
];

const faqs = [
  {
    question: "How do I install the app?",
    answer: "Simply click \"Install\" from the Shopify App Store, and the app will be added to your store automatically. No coding required!",
  },
  {
    question: "Will it slow down my store?",
    answer: "No! Our app is optimized for performance and loads asynchronously, ensuring your store speed is not affected.",
  },
  {
    question: "Can I customize the timer design?",
    answer: "Yes! You can fully customize colors, fonts, text, position, and more to match your brand perfectly.",
  },
  {
    question: "Does it work with all themes?",
    answer: "Yes, Countdown Timer works with all Shopify themes, including custom themes and the latest Online Store 2.0 themes.",
  },
  {
    question: "Can I schedule timers in advance?",
    answer: "Yes! You can schedule timers to automatically start and end at specific dates and times.",
  },
  {
    question: "What happens when the timer ends?",
    answer: "You can configure the timer to hide, show a custom message, or redirect customers to another page when it expires.",
  },
];
