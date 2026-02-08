import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Privacy Policy</h1>
      <p className="text-sm text-gray-600 text-center">Effective Date: March 1, 2025</p>

      <div className="mt-6 space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-700">1. Information We Collect</h2>
          <h3 className="font-medium mt-2">a. Personal Information</h3>
          <ul className="list-disc pl-5 text-gray-600">
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Mailing address</li>
            <li>Payment details (if applicable)</li>
            <li>Identification documents (if required for transactions)</li>
          </ul>
          <h3 className="font-medium mt-4">b. Non-Personal Information</h3>
          <ul className="list-disc pl-5 text-gray-600">
            <li>Browser type</li>
            <li>IP address</li>
            <li>Cookies and tracking technologies</li>
            <li>Property preferences</li>
            <li>Usage data from our website and services</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-700">2. How We Collect Information</h2>
          <p className="text-gray-600">
            We may collect information in various ways, including:
          </p>
          <ul className="list-disc pl-5 text-gray-600">
            <li>When you register or fill out forms on our website</li>
            <li>When you contact us via email, phone, or social media</li>
            <li>Through cookies and tracking technologies</li>
            <li>From third-party sources such as public databases and partners</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-700">3. How We Use Your Information</h2>
          <ul className="list-disc pl-5 text-gray-600">
            <li>Provide and improve our real estate services</li>
            <li>Communicate with you regarding inquiries and transactions</li>
            <li>Personalize your experience based on preferences</li>
            <li>Send promotional and marketing content (opt-out available)</li>
            <li>Analyze website performance and user behavior</li>
            <li>Comply with legal and regulatory requirements</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-700">4. Sharing of Information</h2>
          <p className="text-gray-600">
            We do not sell or rent your personal data. However, we may share your information with:
          </p>
          <ul className="list-disc pl-5 text-gray-600">
            <li>Trusted third-party service providers (e.g., payment processors, marketing partners)</li>
            <li>Legal authorities if required by law</li>
            <li>Business partners for joint promotions or transactions (with consent)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-700">5. Data Security</h2>
          <p className="text-gray-600">
            We implement industry-standard security measures to protect your information. However, no
            method of transmission over the internet is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-700">6. Your Rights & Choices</h2>
          <p className="text-gray-600">You have the right to:</p>
          <ul className="list-disc pl-5 text-gray-600">
            <li>Access, correct, or delete your personal data</li>
            <li>Opt-out of marketing communications</li>
            <li>Request data portability (where applicable)</li>
            <li>Withdraw consent for data processing</li>
          </ul>
          <p className="mt-2 text-gray-600">
            To exercise these rights, contact us at:{" "}
            <a href="mailto:connect@investycoons.com" className="text-blue-500">
              connect@investycoons.com
            </a>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-700">7. Cookies & Tracking Technologies</h2>
          <p className="text-gray-600">
            We use cookies to enhance your browsing experience. You can manage your cookie preferences
            through your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-700">8. Third-Party Links</h2>
          <p className="text-gray-600">
            Our website may contain links to third-party websites. We are not responsible for their
            privacy practices.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-700">9. Updates to This Policy</h2>
          <p className="text-gray-600">
            We may update this Privacy Policy periodically. Any changes will be posted on this page with
            an updated "Effective Date."
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-700">10. Contact Us</h2>
          <p className="text-gray-600">
            If you have any questions, please contact us:
          </p>
          <p className="mt-2 text-gray-600">
            <strong>Investycoons</strong> <br />
            C-55, Sector - 2, Noida 201301 <br />
            <a href="mailto:connect@investycoons.com" className="text-blue-500">
              connect@investycoons.com
            </a>{" "}
            <br />
            <span className="text-gray-600">+91 9311051597</span>
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;