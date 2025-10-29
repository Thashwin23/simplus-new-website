import React from 'react';

// You can replace this mock data with your actual PDF details.
const pdfData = [
  {
    name: "Equity Brokerage",
    description: "Detailed structure for all equity trading charges.",
    link: "/pdfs/pdf1.pdf"
  },
  {
    name: "Futures & Options",
    description: "Brokerage details for F&O (Derivatives) segments.",
    link: "/pdfs/pdf2.pdf"
  },
  {
    name: "Commodity Charges",
    description: "Complete charge list for commodity trading.",
    link: "/pdfs/pdf3.pdf"
  },
  {
    name: "Currency Derivatives",
    description: "Fee structure for currency (FX) derivatives.",
    link: "/pdfs/pdf4.pdf"
  },
  {
    name: "Depository (DP) Charges",
    description: "All Depository Participant charges explained.",
    link: "/pdfs/pdf5.pdf"
  },
  {
    name: "Mutual Fund Fees",
    description: "Fee schedule for mutual fund investments.",
    link: "/pdfs/pdf6.pdf"
  }
];

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 p-8 pt-40">
      <div className="max-w-7xl mx-auto">
        
        {/* === Page Title === */}
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Brokerage Structure
        </h1>
        
        {/* === Responsive Card Grid === */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {pdfData.map((pdf) => (
            // The entire card is a link that opens in a new tab
            <a
              key={pdf.name}
              href={pdf.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-lg border border-gray-200 bg-white p-6 shadow-sm 
                         transition-all duration-300 hover:border-blue-500 hover:shadow-lg hover:-translate-y-1"
            >
              {/* PDF Icon */}
              <svg
                className="h-8 w-8 text-blue-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              
              {/* PDF Name */}
              <h3 className="mt-4 text-lg font-semibold text-gray-900 transition-colors group-hover:text-blue-600">
                {pdf.name}
              </h3>
              
              {/* PDF Description */}
              <p className="mt-1 text-sm text-gray-600">
                {pdf.description}
              </p>
            </a>
          ))}
          
        </div>
      </div>
    </main>
  );
}