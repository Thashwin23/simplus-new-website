import React from 'react';

export default function Disclosures() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 max-lg:pt-30 lg:pt-30">
      <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-lg shadow-md">
        
        {/* === Page Title === */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4 border-b pb-4">
          STATUTORY, BROKERAGE, RISK & OTHER DISCLOSURES
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          AND COMMUNICATION OF GENERAL POLICIES TO MUTUAL FUND INVESTORS OF THIS COMPANY
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          
          {/* === Section 1: Introduction === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">
              1. Introduction:
            </h2>
            <div className="space-y-4">
              <p>
                All mutual fund distributors have to pass an examination conducted by the National Institute of Securities Markets (NISM).
              </p>
              <p>
                Thereafter, they have to register with the Association of Mutual Funds in India (AMFI) and obtain an AMFI Registration Number (ARN).
              </p>
              <p>
                We fulfill both these requirements. The AMFI distributor code of this company is ARN-.
              </p>
              <p>
                When investing in mutual funds, you have two options. You can invest directly with the mutual fund or proceed through a distributor.
              </p>
              <p>
                Investing directly with mutual funds is less expensive. However, you will receive neither advice nor services from us if you choose the direct option.
              </p>
            </div>
          </section>

          {/* === Section 2: AMFI Code of Conduct === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">
              2. AMFI Code of Conduct for Distributors of Mutual Funds:
            </h2>
            <div className="space-y-4">
              <p>
                We are bound by a code of conduct prescribed by AMFI, which is displayed on the notice board of our office and on our website.
              </p>
              <p>
                You are entitled to demand photocopies of this code of conduct or ask for the code of conduct to be emailed to you absolutely free of charge.
              </p>
              <p>
                This code of conduct can also be accessed on the AMFI website (www.amfiindia.com) and the websites of individual mutual funds.
              </p>
              <p>
                You are strongly urged to familiarise yourself with the said code of conduct and form an opinion about whether we are adhering to the same.
              </p>
              <p>
                If you have the slightest reason to believe that we are deviating from the said code, we would be grateful if you bring this to our notice immediately.
              </p>
              <p>
                If in your opinion remedial action is not taken by us within a reasonable time, or you are not satisfied with such remedial action, you must change distributors or go direct immediately.
              </p>
              <p>
                This is in your own interest.
              </p>
            </div>
          </section>

          {/* === Section 3: Important documentation === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">
              3. Important documentation pertaining to mutual fund investment plans advised by us for you, or chosen by you:
            </h2>
            <div className="space-y-4">
              <p>
                Comprehensive documentation about specific mutual fund investment plans is freely available at our office as well as on the websites of all mutual funds.
              </p>
              <p>
                The most comprehensive document is the <strong className="font-semibold">Scheme Information Document (SID)</strong>.
              </p>
              <p>
                Next is the <strong className="font-semibold">Statement of Additional Information (SAI)</strong>.
              </p>
              <p>
                The SID mainly contains information about mutual fund schemes. The SAI primarily contains information about the mutual fund, its asset management company, its trustees, sponsors, etc. The SID should be read together with the SAI and not in isolation, because the SAI is part of the SID.
              </p>
              <p>
                The <strong className="font-semibold">Key Information Memorandum (KIM)</strong> is essentially a summary of the SID and SAI.
              </p>
              <p>
                As per SEBI regulations, every application form is to be accompanied by the KIM.
              </p>
              <p>
                We reiterate that the SID, SAI and KIM of all mutual fund investment plans that we distribute are available at our office and on the websites of mutual funds free of cost.
              </p>
              <p>
                Furthermore, these are amended from time to time and addendums thereto are also available on the websites of the mutual funds and through our office.
              </p>
              <p>
                We strongly recommend that all mutual fund investors make the effort to go through these important documents and other useful publications such as reports and ‘fact sheets’ published by all mutual funds regularly.
              </p>
              <p>
                For up to date information about mutual fund investment plans, monthly fact sheets are very useful and can be accessed at
              </p>
              <p>
                <a href="https://www.amfiindia.com/investor-corner/online-center/monthlyfactsheets" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                  https://www.amfiindia.com/investor-corner/online-center/monthlyfactsheets
                </a>
              </p>
              <p>
                Comprehensive and useful information for mutual fund investors is available in the “Investor Corner” section of the website www.amfiindia.com.
              </p>
              <p>
                This is the website of the Association of Mutual Funds in India.
              </p>
            </div>
          </section>

          {/* === Section 4: Risk, Risk Management... === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">
              4. Risk, Risk Management, Past Performance and Investor Education:
            </h2>
            <div className="space-y-4">
              <p>
                All investments, including mutual fund investments, are fraught with risk.
              </p>
              <p>
                This is the first and most important point that you as a mutual fund investor must understand and accept.
              </p>

              {/* === Specific Risk Disclosure from Disclosures.docx === */}
              <div className="p-4 bg-gray-100 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  RISK DISCLOSURE
                </h3>
                <p>
                  We specifically bring to your attention that in the Scheme Information Documents, Statements of Additional Information and Key Information Memorandum, known commonly by their acronyms SID, SAI and KIM, disclosures are made relating to general risks of investing through mutual fund schemes as well as scheme specific risks such as:
                </p>
                <ul className="list-disc list-outside space-y-2 pl-6 mt-4">
                  <li>
                    (i) Returns being subject to market risk including loss of capital on account of market volatility, force majeure events, changes in political and economic environment, default by issuers of securities to mutual funds, bankruptcy or insolvency of issuers and potential segregation of portfolio by AMC in such circumstances;
                  </li>
                  <li>
                    (ii) Suspension of redemption facility in case the scheme faces liquidity crisis;
                  </li>
                  <li>
                    (iii) Risks associated with subscription to new fund offering of the scheme such as price volatility risk, liquidity risk and delisting risk;
                  </li>
                  <li>
                    (iv) Winding up of schemes on account of illiquid instruments, higher volume of redemption requests from the investors or on account of unforeseen market events.
                  </li>
                </ul>
              </div>
              {/* === End Specific Risk Disclosure === */}

              <p>
                In equity investments, it would be instructive to note that stock markets can go down significantly, even in well-diversified equity investments such as index funds.
              </p>
              <p>
                It would be useful to remember that stock markets fell by about 54% between April 1992 and April 1993, following the Harshad Mehta scam.
              </p>
              <p>
                From February 2000 to September 2001, they fell by about 56%, following the Ketan Parekh scam, the bursting of the tech bubble and the 9/11 terrorist attacks in New York.
              </p>
              <p>
                And the Global Financial Crisis of 2007 succeeded in driving down stock prices by 60%, peak to bottom, between January 2008 and March 2009.
              </p>
              <p>
                Systematic investment can mitigate risk, but certainly not eliminate it.
              </p>
              <p>
                It would be useful to know what kind of risks an investor can face in systematic investments.
              </p>
              <p>
                Those risk can be as high as thirty percent, twenty percent and ten percent in the first, second and third years of equity investing.
              </p>
              <p>
                As an example, take an SIP of Rs 1,000/- per month in an NSE-100 index fund.
              </p>
              <p>
                In one year you would have invested Rs 12,000/-. If you started at the market peak, you can see your investment fall by thirty percent of Rs 12,000/-, that is, Rs 3,600/-.
              </p>
              <p>
                Let’s round it off to Rs 4,000/-. So your Rs 12,000/- systematic investment can have a value of Rs 8,000/- after a year of uninterrupted systematic investment in a serious stock market crash.
              </p>
              <p>
                Similarly, your Rs 24,000/- systematic investment can have a value of Rs 19,000/- after two years of sustained systematic investment.
              </p>
              <p>
                Your Rs 36,000/- systematic investment can have a value of Rs 32,000/- after three years of continuous systematic investment.
              </p>
              <p>
                But this need not be bad news.
              </p>
              <p>
                In fact, seasoned investors pray for negative returns during their first few years of systematic investment.
              </p>
              <p>
                Only then can they be confident that they are buying securities cheap and will get above-average returns when the stock markets rebound.
              </p>
              <p>
                Four hundred and twenty years of stock market history teaches us that no boom lasts for ever and no recession too lasts for ever.
              </p>
              <p>
                Second, risk is of two types – <strong className="font-semibold">risk that cannot be managed</strong> (for example, betting, gambling, speculation in financial, currency, cryptocurrency and commodity markets and games of pure chance) and <strong className="font-semibold">risk that can be managed</strong>.
              </p>
              <p>
                The risk in equity and mutual fund investments can very definitely be managed.
              </p>
              <p>
                This is achieved by employing time-tested risk management tools which can control and significantly reduce risk.
              </p>
              <p>
                Some of these risk management tools are diversification, asset allocation, the setting of investment time horizons, systematic investment and regular reviews.
              </p>
              <p>
                Third, past performance of any mutual fund investment plans is neither a predictor nor a guarantee of future returns.
              </p>
              <p>
                No one can predict future returns. By investing wisely however, you can increase the probability that you will obtain optimum returns and manage risk.
              </p>
              <p>
                Investment author Frank L Netti points out that, “Poor investors seek the highest possible returns, while great investors seek the highest probability of good returns”.
              </p>
              <p>
                Fourth, educating yourself about investment is important. You can read our basic papers on personal finance and investment.
              </p>
              <p>
                Our papers give you:
              </p>
              <ul className="list-disc list-outside space-y-2 pl-6">
                <li>A brief overview of personal investment (separate document sent)</li>
                <li>A simple guide to personal financial planning (separate document sent)</li>
                <li>Sound general investment strategies for mutual fund investments (separate document sent)</li>
                <li>Insights into real estate investment (separate document sent)</li>
                <li>Insights into equity (stock market) investment (separate document sent)</li>
                <li>An explanation of objective-oriented investing (separate document sent)</li>
                <li>A few useful notes on personal finance and investment</li>
              </ul>
              <p>
                Finally, we also urge you to take steps to increase your own knowledge of personal investment and personal finance.
              </p>
              <p>
                For this, we have a list of recommended reading, which contains the world’s best books and literature on investment.
              </p>
            </div>
          </section>

          {/* === Section 5: Commission Disclosure === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">
              5. Disclosure about commissions earned by us on your investments:
            </h2>
            <div className="space-y-4">
              <p>
                We do not charge advisory fees or transaction fees to any of our investors for mutual fund investments.
              </p>
              <p>
                We do receive commissions from mutual funds on investments routed through us.
              </p>
              <p>
                Comprehensive details about such commissions are contained in “brokerage structure” documents supplied to us at regular intervals by mutual funds with whom we are associated.
              </p>
              <p>
                Printouts of these brokerage structures are displayed prominently on the main notice board of our office and also on our website www.simpluswealth.com
              </p>
              <p>
                We do not do business with all mutual funds in India. We only deal with about ten leading funds.
              </p>
              <p>
                All brokerage reports of mutual funds with which we are empanelled are displayed at our office, and on our website.
              </p>
              <p>
                You can thus be aware of remuneration in the form of trail and other commissions received by us for the different schemes of various mutual funds from which schemes recommended to you are chosen.
              </p>
              <p>
                You are also entitled to obtain printouts/photocopies of the said brokerage reports or have them emailed to you free of charge.
              </p>
              <p>
                Finally, commissions paid to us appear in the consolidated account statements (CAS) that are emailed to all mutual fund investors at stipulated intervals.
              </p>
              <p>
                We make it very clear that under no circumstances will we rebate or pass back commissions to investors.
              </p>
              <p>
                We deliberately choose simple, low-cost investment plans of mutual funds because these turn out to be best for normal investors.
              </p>
              <p>
                The actual brokerages we receive on these funds are as follows:
              </p>
              <ul className="list-disc list-outside space-y-2 pl-6">
                <li>On overnight, liquid, ultra-short term, money market and low duration funds: Between 0.04% and 0.65%</li>
                <li>On equity savings funds: Between 0.4% and 1.10%</li>
                <li>On equity index funds: Between 0.15% and 0.3% on NSE-50 funds, between 0.3% and 0.45% on Nifty Next 50 funds and 0.42% and 0.65% on Nifty Midcap 150 and Nifty Total Market index funds.</li>
              </ul>
            </div>
          </section>

          {/* === Section 6: Complaints === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">
              6. Complaints and investor grievance redressal:
            </h2>
            <div className="space-y-4">
              <p>
                If you have any grievances against our company, please address the same to us either in person or by telephone or in writing, including by email.
              </p>
              <p>
                Our address and contact details appear at the head of this disclosure document.
              </p>
              <p>
                We inform you that while you can contact any of our staff for formalities, documentation, procedures and routine work, investor grievances must be brought straightaway to the personal attention of the top management.
              </p>
              <p>
                You may therefore direct your complaints about mutual fund investments to any one of the following:
              </p>
              <ul className="list-disc list-outside space-y-2 pl-6">
                <li>Mr Deepak K Rao, Founder & Director, +91 95355 69667</li>
                <li>Ms. Nireeksha Karkera, Client Service, +91 93792 15250</li>
              </ul>
              <p>
                We try our best to redress grievances within a week.
              </p>
              <p>
                Do not hesitate to revert to us if any grievance is not redressed within a week.
              </p>
              <p>
                Apart from grievances, your suggestions and feedback are also always welcome.
              </p>
            </div>
          </section>

          {/* === Section 7: Company's Activities === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">
              7. Disclosure about the company’s own activities and investments:
            </h2>
            <div className="space-y-4">
              <p>
                The principal activity of this company is to provide personal investment services to individual investors.
              </p>
              <p>
                The main area of the company’s operations is mutual fund distribution.
              </p>
              <p>
                The firm makes investments of its own, almost entirely in mutual funds.
              </p>
              <p>
                The investment strategies employed and investments chosen by the firm are exactly the same as the ones recommended to its clients.
              </p>
              <p>
                Thus, we believe in eating our own cooking. Incorrect advice by us will affect our investments as much as yours.
              </p>
              <p>
                Thereby, we attempt to establish a commonality of interest, while eliminating conflicts of interest in this area.
              </p>
              <p>
                The company’s investment programme comprises of long-term, passive, buy-and-hold strategies, with no element of speculation, churning or short-termism whatsoever.
              </p>
              <p>
                The company’s investments are on auto-pilot, via long-term SIPs and STPs.
              </p>
              <p>
                Our own investing programme ensures that the incidental advice given to clients is based on, not just our extensive reading, but also practical experience, and therefore carries credibility.
              </p>
              <p>
                We do not accept gifts from mutual funds or other financial institutions, beyond tokens such as a box of sweets for Deepavali.
              </p>
              <p>
                In the past, leading mutual funds have offered us foreign junkets because we reached certain levels of business.
              </p>
              <p>
                We have refused each and every one of these offers and will continue to do so.
              </p>
              <p>
                We also do not participate in business augmentation contests which such organisations come out with from time to time.
              </p>
              <p>
                If we recommend an investment plan or mutual fund, it is solely because we believe it suitably addresses a financial need of the investor to whom it is recommended.
              </p>
              <p>
                Our company or its workforce is never under any pressure to meet sales or business targets.
              </p>
              <p>
                None of our staff receive sales or volume based incentives. They are paid only salaries.
              </p>
              <p>
                And our only expectation from them is a high level of client service.
              </p>
              <p>
                Basic and broad general advice to investors is given in our literature on personal investment and finance referred to above.
              </p>
              <p>
                Care is taken to ensure that the mutual fund investments suggested are suitable to clients.
              </p>
              <p>
                But we do not do detailed financial planning or offer detailed and comprehensive investment advice to individual clients.
              </p>
              <p>
                Only advice incidental to our primary activities is given. So, continue with us only if you think that the level of advice you get from our firm is sufficient for your needs.
              </p>
            </div>
          </section>

          {/* === Section 8: Important Links === */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">
              8. Important Links
            </h2>
            <div className="space-y-4">
              <p>
                Here are links to useful websites of the regulator and association of mutual funds and also to the SID, SAI and KIM of the main mutual funds with which we actively do business:
              </p>
              <ul className="list-disc list-outside space-y-3 pl-6 text-sm">
                <li>
                  <strong className="font-semibold text-base block">SECURITIES & EXCHANGE BOARD OF INDIA (SEBI):</strong>
                  <a href="https://www.sebi.gov.in/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.sebi.gov.in/
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">ASSOCIATION OF MUTUAL FUNDS IN INDIA (AMFI):</strong>
                  <a href="https://www.amfiindia.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.amfiindia.com/
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">SID, SAI & KIM of SBI Mutual Fund:</strong>
                  <a href="https://www.sbimf.com/offer-document-sid-kim" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.sbimf.com/offer-document-sid-kim
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">SID, SAI & KIM of HDFC Mutual Fund:</strong>
                  <a href="https://www.hdfcfund.com/investor-services/fund-documents/sid" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.hdfcfund.com/investor-services/fund-documents/sid
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">SID, SAI & KIM of ICICI Prudential Mutual Fund:</strong>
                  <a href="https://www.archive.icicipruamc.com/downloads/sid" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.archive.icicipruamc.com/downloads/sid
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">SID, SAI & KIM of Nippon India Mutual Fund:</strong>
                  <a href="https://mf.nipponindiaim.com/investor-service/downloads/scheme-information-document" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://mf.nipponindiaim.com/investor-service/downloads/scheme-information-document
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">SID, SAI & KIM of Franklin Templeton India Mutual Fund:</strong>
                  <a href="https://www.franklintempletonindia.com/downloads/fund-documents" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.franklintempletonindia.com/downloads/fund-documents
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">SID, SAI & KIM of Tata Mutual Fund:</strong>
                  <a href="https://www.tatamutualfund.com/information-documents/sid" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.tatamutualfund.com/information-documents/sid
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">SID, SAI & KIM of HSBC Mutual Fund:</strong>
                  <a href="https://www.assetmanagement.hsbc.co.in/en/mutual-funds/investor-resources?Date=&Cap=&Doc=kim,sid,sai#&module-17=1" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.assetmanagement.hsbc.co.in/en/mutual-funds/investor-resources?Date=&Cap=&Doc=kim,sid,sai#&module-17=1
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">SID, SAI & KIM of DSP Mutual Fund:</strong>
                  <a href="https://www.dspim.com/downloads?category=Information%20Documents&sub_category=SID/SAI" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.dspim.com/downloads?category=Information%20Documents&sub_category=SID/SAI
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">SID, SAI & KIM of Sundaram Mutual Fund:</strong>
                  <a href="https://www.sundarammutual.com/Scheme-Summary-SID" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.sundarammutual.com/Scheme-Summary-SID
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">SID, SAI & KIM of Bandhan Mutual Fund:</strong>
                  <a href="https://bandhanmutual.com/downloads/sid" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://bandhanmutual.com/downloads/sid
                  </a>
                  <br />
                  <a href="https://bandhanmutual.com/downloads/kim" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://bandhanmutual.com/downloads/kim
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">SID, SAI & KIM of Motilal Oswal Mutual Fund:</strong>
                  <a href="https://www.motilaloswalmf.com/download/sid" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.motilaloswalmf.com/download/sid
                  </a>
                  <br />
                  <a href="https://www.motilaloswalmf.com/download/sai" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.motilaloswalmf.com/download/sai
                  </a>
                  <br />
                  <a href="https://www.motilaloswalmf.com/download/key-information-memorandum" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.motilaloswalmf.com/download/key-information-memorandum
                  </a>
                </li>
                <li>
                  <strong className="font-semibold text-base block">LINK TO A SINGLE RESOURCE FOR MONTHLY FACT SHEETS OF ALL MUTUAL FUNDS:</strong>
                  <a href="https://www.amfiindia.com/investor-corner/online-center/trackmfinvestment.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    https://www.amfiindia.com/investor-corner/online-center/trackmfinvestment.html
                  </a>
                </li>
              </ul>
            </div>
          </section>

          {/* === Sign-off === */}
          <section className="pt-8 mt-12 border-t">
            <p className="text-gray-800">
              For Simplus Wealth Private Limited,
            </p>
            <p className="text-lg font-semibold text-gray-900 mt-4">
              Deepak Krishnamurty Rao
            </p>
            <p className="text-gray-700">
              Founder & Director
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}