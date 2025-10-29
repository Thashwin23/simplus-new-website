import React from 'react';

export default function Disclosures() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 pt-30">
      <div className="max-w-4xl mx-auto bg-whites p-8 sm:p-12 rounded-lg shadow-mds">
        
        {/* === Page Title === */}
        <h1 className="text-4xl font-bold text-gray-900 mb-8 border-b pb-4">
          Disclosures
        </h1>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          
          {/* === Introduction Section === */}
          <p className="text-lg">
            Welcome to Simplus Wealth. This page outlines important disclosures and terms of use for our services and website. By accessing or using our services, you acknowledge that you have read, understood, and agree to be bound by these disclosures.
          </p>

          {/* === Section 1: No Investment Advice === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-3">
              1. No Investment Advice or Solicitation
            </h2>
            <p>
              The content provided on this website by **Simplus Wealth** is for informational and educational purposes only. It does not constitute investment advice, financial advice, trading advice, or any other sort of advice. 
            </p>
            <p className="mt-4">
              **Simplus Wealth** does not recommend that any specific security, portfolio of securities, transaction, or investment strategy is suitable for any specific person. You should not construe any information or other material available through our services as legal, tax, investment, financial, or other advice. You alone assume the sole responsibility of evaluating the merits and risks associated with the use of any information or other content before making any decisions based on such information.
            </p>
          </section>

          {/* === Section 2: Risk Disclosure === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-3">
              2. Risk Disclosure
            </h2>
            <p>
              All investments involve risk and the past performance of a security, or financial product does not guarantee future results or returns. Keep in mind that while diversification may help spread risk, it does not assure a profit or protect against loss in a down market.
            </p>
            <p className="mt-4">
              There is always the potential of losing money when you invest in securities or other financial products. Investors should consider their investment objectives and risks carefully before investing.
            </p>
          </section>
          
          {/* === Section 3: Third-Party Links === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-3">
              3. Third-Party Links & Content
            </h2>
            <p>
              Our service may contain links to third-party websites or services that are not owned or controlled by **Simplus Wealth**. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services.
            </p>
            <p className="mt-4">
              You further acknowledge and agree that **Simplus Wealth** shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods, or services available on or through any such websites or services.
            </p>
          </section>

          {/* === Section 4: Limitation of Liability === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-3">
              4. Limitation of Liability
            </h2>
            <p>
              In no event shall **Simplus Wealth**, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the service; (ii) any conduct or content of any third party on the service; (iii) any content obtained from the service; and (iv) unauthorized access, use or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence) or any other legal theory, whether or not we have been informed of the possibility of such damage.
            </p>
          </section>

          {/* === Contact Information === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-3">
              5. Contact Us
            </h2>
            <p>
              If you have any questions about these Disclosures, please contact us at [Your Contact Email/Page].
            </p>
          </section>

          <p className="text-sm text-gray-500 pt-8 mt-8 border-t">
            Last updated: October 29, 2025
          </p>

        </div>
      </div>
    </main>
  );
}