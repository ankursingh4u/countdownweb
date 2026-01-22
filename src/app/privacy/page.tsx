import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Countdown Timer",
  description: "Privacy Policy for Countdown Timer Shopify App",
};

export default function PrivacyPolicy() {
  return (
    <main className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
        <p className="text-gray-500 mb-12">Last updated: January 22, 2025</p>

        <div className="prose prose-gray max-w-none">
          <p className="text-gray-600 mb-6">
            This Privacy Policy describes how Countdown Timer (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) collects, uses, and shares information when you install or use our Shopify application (&quot;App&quot;).
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">1. Information We Collect</h2>
          <p className="text-gray-600 mb-4">When you install and use our App, we may collect the following types of information:</p>
          <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
            <li><strong>Store Information:</strong> Your Shopify store name, URL, and email address associated with your Shopify account.</li>
            <li><strong>App Usage Data:</strong> Information about how you use and interact with the App, including timer configurations, settings, and preferences.</li>
            <li><strong>Technical Data:</strong> Browser type, device information, IP address, and other technical details necessary for the App to function properly.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">2. How We Use Your Information</h2>
          <p className="text-gray-600 mb-4">We use the collected information for the following purposes:</p>
          <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
            <li>To provide, maintain, and improve the App&apos;s functionality</li>
            <li>To communicate with you about your account, updates, and support requests</li>
            <li>To send you promotional communications (with your consent)</li>
            <li>To monitor and analyze usage patterns and trends</li>
            <li>To detect, prevent, and address technical issues</li>
            <li>To comply with legal obligations</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">3. Information Sharing</h2>
          <p className="text-gray-600 mb-4">We do not sell, rent, or trade your personal information to third parties. We may share your information only in the following circumstances:</p>
          <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
            <li><strong>Service Providers:</strong> We may share information with third-party service providers who assist us in operating the App (e.g., hosting providers, analytics services).</li>
            <li><strong>Legal Requirements:</strong> We may disclose information if required by law or in response to valid requests by public authorities.</li>
            <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred to the acquiring entity.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">4. Data Retention</h2>
          <p className="text-gray-600 mb-6">
            We retain your information for as long as your account is active or as needed to provide you with the App&apos;s services. If you uninstall the App, we will delete your data within 30 days, except where we are required to retain it for legal purposes.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">5. Data Security</h2>
          <p className="text-gray-600 mb-6">
            We implement appropriate technical and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">6. Your Rights</h2>
          <p className="text-gray-600 mb-4">Depending on your location, you may have the following rights regarding your personal information:</p>
          <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
            <li>Access and receive a copy of your personal data</li>
            <li>Correct inaccurate or incomplete data</li>
            <li>Request deletion of your personal data</li>
            <li>Object to or restrict processing of your data</li>
            <li>Data portability</li>
            <li>Withdraw consent at any time</li>
          </ul>
          <p className="text-gray-600 mb-6">To exercise these rights, please contact us using the information provided below.</p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">7. Cookies and Tracking</h2>
          <p className="text-gray-600 mb-6">
            Our App may use cookies and similar tracking technologies to enhance functionality and collect usage data. These are essential for the App to function properly and cannot be disabled without affecting the App&apos;s performance.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">8. Third-Party Services</h2>
          <p className="text-gray-600 mb-6">
            The App integrates with Shopify&apos;s platform. Your use of Shopify is governed by Shopify&apos;s own privacy policy. We encourage you to review Shopify&apos;s privacy practices.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">9. Children&apos;s Privacy</h2>
          <p className="text-gray-600 mb-6">
            Our App is not intended for use by individuals under the age of 18. We do not knowingly collect personal information from children.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">10. International Data Transfers</h2>
          <p className="text-gray-600 mb-6">
            Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your data during such transfers.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">11. Changes to This Policy</h2>
          <p className="text-gray-600 mb-6">
            We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4">12. Contact Us</h2>
          <p className="text-gray-600 mb-4">If you have any questions about this Privacy Policy or our data practices, please contact us at:</p>
          <p className="text-gray-600">
            Email: <a href="mailto:support@laparenza.com" className="text-emerald-500 hover:underline">support@laparenza.com</a>
          </p>
        </div>
      </div>
    </main>
  );
}
