"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShieldAlert,
  FileText,
  Info,
  DollarSign,
  MessageSquare,
  Briefcase,
  Link as LinkIcon,
  ExternalLink,
} from "lucide-react";

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 50, damping: 20 },
  },
};

export default function Disclosures() {
  return (
    // UPDATED LAYOUT:
    // 1. Mobile: pt-28 (Top Padding) to clear Navbar, pb-16 (Bottom Padding)
    // 2. Desktop: py-32 (Vertical Padding)
    <div className="min-h-screen bg-[#111B22] relative font-sans overflow-hidden pt-28 pb-16 px-6 md:py-32 md:px-12">
      {/* --- Background Ambience --- */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#324CEA]/5 rounded-full blur-[80px] md:blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#00CE67]/5 rounded-full blur-[80px] md:blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* === Header (Refined Typography) === */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 border-l-[4px] md:border-l-[6px] border-[#324CEA] pl-5 md:pl-8"
        >
          {/* UPDATED HEADING:
              - Reduced sizes to balance the UPPERCASE style.
              - Mobile: text-2xl | Desktop: text-5xl/6xl
          */}
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight uppercase tracking-wide">
            Statutory, Brokerage, <br /> Risk & Other Disclosures
          </h1>

          {/* UPDATED SUBTITLE:
              - Reduced size for better hierarchy.
              - Mobile: text-sm | Desktop: text-xl
          */}
          <p className="text-gray-400 text-sm md:text-xl font-medium leading-relaxed max-w-4xl tracking-wide uppercase opacity-80">
            AND COMMUNICATION OF GENERAL POLICIES TO MUTUAL FUND INVESTORS OF
            THIS COMPANY
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8 md:space-y-12"
        >
          {/* === Section 1: Introduction === */}
          <DisclosureCard number="1" title="Introduction:" icon={Info}>
            <p>
              All mutual fund distributors have to pass an examination conducted
              by the National Institute of Securities Markets (NISM).
            </p>
            <p>
              Thereafter, they have to register with the Association of Mutual
              Funds in India (AMFI) and obtain an AMFI Registration Number
              (ARN).
            </p>
            <p>
              We fulfill both these requirements. The AMFI distributor code of
              this company is ARN-.
            </p>
            <p>
              When investing in mutual funds, you have two options. You can
              invest directly with the mutual fund or proceed through a
              distributor.
            </p>
            <p>
              Investing directly with mutual funds is less expensive. However,
              you will receive neither advice nor services from us if you choose
              the direct option.
            </p>
          </DisclosureCard>

          {/* === Section 2: AMFI Code === */}
          <DisclosureCard
            number="2"
            title="AMFI Code of Conduct for Distributors of Mutual Funds:"
            icon={FileText}
          >
            <p>
              We are bound by a code of conduct prescribed by AMFI, which is
              displayed on the notice board of our office and on our website.
            </p>
            <p>
              You are entitled to demand photocopies of this code of conduct or
              ask for the code of conduct to be emailed to you absolutely free
              of charge.
            </p>
            <p>
              This code of conduct can also be accessed on the AMFI website (
              <a
                href="https://www.amfiindia.com"
                target="_blank"
                className="text-[#324CEA] font-bold hover:underline"
              >
                www.amfiindia.com
              </a>
              ) and the websites of individual mutual funds.
            </p>
            <p>
              You are strongly urged to familiarise yourself with the said code
              of conduct and form an opinion about whether we are adhering to
              the same.
            </p>
            <p>
              If you have the slightest reason to believe that we are deviating
              from the said code, we would be grateful if you bring this to our
              notice immediately.
            </p>
            <p>
              If in your opinion remedial action is not taken by us within a
              reasonable time, or you are not satisfied with such remedial
              action, you must change distributors or go direct immediately.
            </p>
            <p>This is in your own interest.</p>
          </DisclosureCard>

          {/* === Section 3: Documentation === */}
          <DisclosureCard
            number="3"
            title="Important documentation pertaining to mutual fund investment plans advised by us for you, or chosen by you:"
            icon={FileText}
          >
            <p>
              Comprehensive documentation about specific mutual fund investment
              plans is freely available at our office as well as on the websites
              of all mutual funds.
            </p>
            <p>
              The most comprehensive document is the{" "}
              <strong className="text-white">
                Scheme Information Document (SID)
              </strong>
              .
            </p>
            <p>
              Next is the{" "}
              <strong className="text-white">
                Statement of Additional Information (SAI)
              </strong>
              .
            </p>
            <p>
              The SID mainly contains information about mutual fund schemes. The
              SAI primarily contains information about the mutual fund, its
              asset management company, its trustees, sponsors, etc. The SID
              should be read together with the SAI and not in isolation, because
              the SAI is part of the SID.
            </p>
            <p>
              The{" "}
              <strong className="text-white">
                Key Information Memorandum (KIM)
              </strong>{" "}
              is essentially a summary of the SID and SAI.
            </p>
            <p>
              As per SEBI regulations, every application form is to be
              accompanied by the KIM.
            </p>
            <p>
              We reiterate that the SID, SAI and KIM of all mutual fund
              investment plans that we distribute are available at our office
              and on the websites of mutual funds free of cost.
            </p>
            <p>
              Furthermore, these are amended from time to time and addendums
              thereto are also available on the websites of the mutual funds and
              through our office.
            </p>
            <p>
              We strongly recommend that all mutual fund investors make the
              effort to go through these important documents and other useful
              publications such as reports and ‘fact sheets’ published by all
              mutual funds regularly.
            </p>
            <p>
              For up to date information about mutual fund investment plans,
              monthly fact sheets are very useful and can be accessed at
            </p>
            <p className="break-all">
              <a
                href="https://www.amfiindia.com/investor-corner/online-center/monthlyfactsheets"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#324CEA] font-bold hover:underline text-sm md:text-lg"
              >
                https://www.amfiindia.com/investor-corner/online-center/monthlyfactsheets
              </a>
            </p>
            <p>
              Comprehensive and useful information for mutual fund investors is
              available in the “Investor Corner” section of the website
              www.amfiindia.com.
            </p>
            <p>
              This is the website of the Association of Mutual Funds in India.
            </p>
          </DisclosureCard>

          {/* === Section 4: Risk === */}
          <motion.div variants={itemVariants} className="relative group">
            {/* Highlight Glow for Risk Section */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-[2rem] blur opacity-50 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative bg-[#1A202C] rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-12 border border-red-500/20 shadow-2xl">
              <div className="flex items-start gap-3 md:gap-5 mb-6 md:mb-8">
                {/* UPDATED: text-xl mobile -> text-3xl desktop */}
                <h2 className="text-xl md:text-3xl font-bold text-white leading-tight">
                  <span className="text-red-500 mr-3">4.</span>
                  Risk Management, Past Performance and Investor Education:
                </h2>
              </div>

              <div className="space-y-6 text-gray-300 leading-relaxed text-sm md:text-lg">
                <p>
                  All investments, including mutual fund investments, are
                  fraught with risk.
                </p>
                <p>
                  This is the first and most important point that you as a
                  mutual fund investor must understand and accept.
                </p>

                {/* Specific Risk Block */}
                <div className="bg-red-500/5 border border-red-500/10 p-5 md:p-8 rounded-2xl my-6 md:my-8">
                  <h3 className="text-red-400 font-bold mb-4 text-base md:text-xl uppercase tracking-wide flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5" /> RISK DISCLOSURE
                  </h3>
                  <p className="text-gray-200 mb-4 font-medium text-xs md:text-base">
                    We specifically bring to your attention that in the Scheme
                    Information Documents, Statements of Additional Information
                    and Key Information Memorandum, known commonly by their
                    acronyms SID, SAI and KIM, disclosures are made relating to
                    general risks of investing through mutual fund schemes as
                    well as scheme specific risks such as:
                  </p>
                  <ul className="list-disc pl-5 space-y-3 text-gray-300 text-xs md:text-base">
                    <li>
                      (i) Returns being subject to market risk including loss of
                      capital on account of market volatility, force majeure
                      events, changes in political and economic environment,
                      default by issuers of securities to mutual funds,
                      bankruptcy or insolvency of issuers and potential
                      segregation of portfolio by AMC in such circumstances;
                    </li>
                    <li>
                      (ii) Suspension of redemption facility in case the scheme
                      faces liquidity crisis;
                    </li>
                    <li>
                      (iii) Risks associated with subscription to new fund
                      offering of the scheme such as price volatility risk,
                      liquidity risk and delisting risk;
                    </li>
                    <li>
                      (iv) Winding up of schemes on account of illiquid
                      instruments, higher volume of redemption requests from the
                      investors or on account of unforeseen market events.
                    </li>
                  </ul>
                </div>

                <p>
                  In equity investments, it would be instructive to note that
                  stock markets can go down significantly, even in
                  well-diversified equity investments such as index funds.
                </p>
                <p>
                  It would be useful to remember that stock markets fell by
                  about 54% between April 1992 and April 1993, following the
                  Harshad Mehta scam.
                </p>
                <p>
                  From February 2000 to September 2001, they fell by about 56%,
                  following the Ketan Parekh scam, the bursting of the tech
                  bubble and the 9/11 terrorist attacks in New York.
                </p>
                <p>
                  And the Global Financial Crisis of 2007 succeeded in driving
                  down stock prices by 60%, peak to bottom, between January 2008
                  and March 2009.
                </p>
                <p>
                  Systematic investment can mitigate risk, but certainly not
                  eliminate it.
                </p>
                <p>
                  It would be useful to know what kind of risks an investor can
                  face in systematic investments.
                </p>
                <p>
                  Those risk can be as high as thirty percent, twenty percent
                  and ten percent in the first, second and third years of equity
                  investing.
                </p>
                <p>
                  As an example, take an SIP of Rs 1,000/- per month in an
                  NSE-100 index fund.
                </p>
                <p>
                  In one year you would have invested Rs 12,000/-. If you
                  started at the market peak, you can see your investment fall
                  by thirty percent of Rs 12,000/-, that is, Rs 3,600/-.
                </p>
                <p>
                  Let’s round it off to Rs 4,000/-. So your Rs 12,000/-
                  systematic investment can have a value of Rs 8,000/- after a
                  year of uninterrupted systematic investment in a serious stock
                  market crash.
                </p>
                <p>
                  Similarly, your Rs 24,000/- systematic investment can have a
                  value of Rs 19,000/- after two years of sustained systematic
                  investment.
                </p>
                <p>
                  Your Rs 36,000/- systematic investment can have a value of Rs
                  32,000/- after three years of continuous systematic
                  investment.
                </p>
                <p>But this need not be bad news.</p>
                <p>
                  In fact, seasoned investors pray for negative returns during
                  their first few years of systematic investment.
                </p>
                <p>
                  Only then can they be confident that they are buying
                  securities cheap and will get above-average returns when the
                  stock markets rebound.
                </p>
                <p>
                  Four hundred and twenty years of stock market history teaches
                  us that no boom lasts for ever and no recession too lasts for
                  ever.
                </p>
                <p>
                  Second, risk is of two types –{" "}
                  <strong className="text-white">
                    risk that cannot be managed
                  </strong>{" "}
                  (for example, betting, gambling, speculation in financial,
                  currency, cryptocurrency and commodity markets and games of
                  pure chance) and{" "}
                  <strong className="text-white">
                    risk that can be managed
                  </strong>
                  .
                </p>
                <p>
                  The risk in equity and mutual fund investments can very
                  definitely be managed.
                </p>
                <p>
                  This is achieved by employing time-tested risk management
                  tools which can control and significantly reduce risk.
                </p>
                <p>
                  Some of these risk management tools are diversification, asset
                  allocation, the setting of investment time horizons,
                  systematic investment and regular reviews.
                </p>
                <p>
                  Third, past performance of any mutual fund investment plans is
                  neither a predictor nor a guarantee of future returns.
                </p>
                <p>
                  No one can predict future returns. By investing wisely
                  however, you can increase the probability that you will obtain
                  optimum returns and manage risk.
                </p>
                <p>
                  Investment author Frank L Netti points out that, “Poor
                  investors seek the highest possible returns, while great
                  investors seek the highest probability of good returns”.
                </p>
                <p>
                  Fourth, educating yourself about investment is important. You
                  can read our basic papers on personal finance and investment.
                </p>
                <p>Our papers give you:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    A brief overview of personal investment (separate document
                    sent)
                  </li>
                  <li>
                    A simple guide to personal financial planning (separate
                    document sent)
                  </li>
                  <li>
                    Sound general investment strategies for mutual fund
                    investments (separate document sent)
                  </li>
                  <li>
                    Insights into real estate investment (separate document
                    sent)
                  </li>
                  <li>
                    Insights into equity (stock market) investment (separate
                    document sent)
                  </li>
                  <li>
                    An explanation of objective-oriented investing (separate
                    document sent)
                  </li>
                  <li>A few useful notes on personal finance and investment</li>
                </ul>
                <p>
                  Finally, we also urge you to take steps to increase your own
                  knowledge of personal investment and personal finance.
                </p>
                <p>
                  For this, we have a list of recommended reading, which
                  contains the world’s best books and literature on investment.
                </p>
              </div>
            </div>
          </motion.div>

          {/* === Section 5: Commissions === */}
          <DisclosureCard
            number="5"
            title="Disclosure about commissions earned by us on your investments:"
            icon={DollarSign}
          >
            <p>
              We do not charge advisory fees or transaction fees to any of our
              investors for mutual fund investments.
            </p>
            <p>
              We do receive commissions from mutual funds on investments routed
              through us.
            </p>
            <p>
              Comprehensive details about such commissions are contained in
              “brokerage structure” documents supplied to us at regular
              intervals by mutual funds with whom we are associated.
            </p>
            <p>
              Printouts of these brokerage structures are displayed prominently
              on the main notice board of our office and also on our website
              www.simpluswealth.com
            </p>
            <p>
              We do not do business with all mutual funds in India. We only deal
              with about ten leading funds.
            </p>
            <p>
              All brokerage reports of mutual funds with which we are empanelled
              are displayed at our office, and on our website.
            </p>
            <p>
              You can thus be aware of remuneration in the form of trail and
              other commissions received by us for the different schemes of
              various mutual funds from which schemes recommended to you are
              chosen.
            </p>
            <p>
              You are also entitled to obtain printouts/photocopies of the said
              brokerage reports or have them emailed to you free of charge.
            </p>
            <p>
              Finally, commissions paid to us appear in the consolidated account
              statements (CAS) that are emailed to all mutual fund investors at
              stipulated intervals.
            </p>
            <p>
              We make it very clear that under no circumstances will we rebate
              or pass back commissions to investors.
            </p>
            <p>
              We deliberately choose simple, low-cost investment plans of mutual
              funds because these turn out to be best for normal investors.
            </p>
            <p>
              The actual brokerages we receive on these funds are as follows:
            </p>
            <div className="p-4 md:p-6 bg-white/5 rounded-2xl border border-white/10 mt-4">
              <ul className="list-disc pl-5 space-y-3 text-gray-300">
                <li>
                  On overnight, liquid, ultra-short term, money market and low
                  duration funds:{" "}
                  <span className="text-[#324CEA] font-bold">
                    Between 0.04% and 0.65%
                  </span>
                </li>
                <li>
                  On equity savings funds:{" "}
                  <span className="text-[#324CEA] font-bold">
                    Between 0.4% and 1.10%
                  </span>
                </li>
                <li>
                  On equity index funds:{" "}
                  <span className="text-[#324CEA] font-bold">
                    Between 0.15% and 0.3%
                  </span>{" "}
                  on NSE-50 funds,{" "}
                  <span className="text-[#324CEA] font-bold">
                    between 0.3% and 0.45%
                  </span>{" "}
                  on Nifty Next 50 funds and{" "}
                  <span className="text-[#324CEA] font-bold">
                    0.42% and 0.65%
                  </span>{" "}
                  on Nifty Midcap 150 and Nifty Total Market index funds.
                </li>
              </ul>
            </div>
          </DisclosureCard>

          {/* === Section 6: Complaints === */}
          <DisclosureCard
            number="6"
            title="Complaints and investor grievance redressal:"
            icon={MessageSquare}
          >
            <p>
              If you have any grievances against our company, please address the
              same to us either in person or by telephone or in writing,
              including by email.
            </p>
            <p>
              Our address and contact details appear at the head of this
              disclosure document.
            </p>
            <p>
              We inform you that while you can contact any of our staff for
              formalities, documentation, procedures and routine work, investor
              grievances must be brought straightaway to the personal attention
              of the top management.
            </p>
            <p>
              You may therefore direct your complaints about mutual fund
              investments to any one of the following:
            </p>
            <div className="grid md:grid-cols-2 gap-4 md:gap-6 mt-6">
              <div className="p-5 md:p-6 bg-[#324CEA]/10 rounded-2xl border border-[#324CEA]/20 hover:border-[#324CEA]/50 transition-colors">
                <p className="text-white text-base md:text-xl font-bold">
                  Mr Deepak K Rao
                </p>
                <p className="text-xs md:text-sm text-[#324CEA] uppercase tracking-wider mb-2 font-bold">
                  Founder & Director
                </p>
                <p className="text-gray-300 text-sm md:text-lg">
                  +91 95355 69667
                </p>
              </div>
              <div className="p-5 md:p-6 bg-[#324CEA]/10 rounded-2xl border border-[#324CEA]/20 hover:border-[#324CEA]/50 transition-colors">
                <p className="text-white text-base md:text-xl font-bold">
                  Ms. Nireeksha Karkera
                </p>
                <p className="text-xs md:text-sm text-[#324CEA] uppercase tracking-wider mb-2 font-bold">
                  Client Service
                </p>
                <p className="text-gray-300 text-sm md:text-lg">
                  +91 93792 15250
                </p>
              </div>
            </div>
            <p>We try our best to redress grievances within a week.</p>
            <p>
              Do not hesitate to revert to us if any grievance is not redressed
              within a week.
            </p>
            <p>
              Apart from grievances, your suggestions and feedback are also
              always welcome.
            </p>
          </DisclosureCard>

          {/* === Section 7: Company Activities === */}
          <DisclosureCard
            number="7"
            title="Disclosure about the company’s own activities and investments:"
            icon={Briefcase}
          >
            <p>
              The principal activity of this company is to provide personal
              investment services to individual investors.
            </p>
            <p>
              The main area of the company’s operations is mutual fund
              distribution.
            </p>
            <p>
              The firm makes investments of its own, almost entirely in mutual
              funds.
            </p>
            <p>
              The investment strategies employed and investments chosen by the
              firm are exactly the same as the ones recommended to its clients.
            </p>
            <p>
              Thus, we believe in eating our own cooking. Incorrect advice by us
              will affect our investments as much as yours.
            </p>
            <p>
              Thereby, we attempt to establish a commonality of interest, while
              eliminating conflicts of interest in this area.
            </p>
            <p>
              The company’s investment programme comprises of long-term,
              passive, buy-and-hold strategies, with no element of speculation,
              churning or short-termism whatsoever.
            </p>
            <p>
              The company’s investments are on auto-pilot, via long-term SIPs
              and STPs.
            </p>
            <p>
              Our own investing programme ensures that the incidental advice
              given to clients is based on, not just our extensive reading, but
              also practical experience, and therefore carries credibility.
            </p>
            <p>
              We do not accept gifts from mutual funds or other financial
              institutions, beyond tokens such as a box of sweets for Deepavali.
            </p>
            <p>
              In the past, leading mutual funds have offered us foreign junkets
              because we reached certain levels of business.
            </p>
            <p>
              We have refused each and every one of these offers and will
              continue to do so.
            </p>
            <p>
              We also do not participate in business augmentation contests which
              such organisations come out with from time to time.
            </p>
            <p>
              If we recommend an investment plan or mutual fund, it is solely
              because we believe it suitably addresses a financial need of the
              investor to whom it is recommended.
            </p>
            <p>
              Our company or its workforce is never under any pressure to meet
              sales or business targets.
            </p>
            <p>
              None of our staff receive sales or volume based incentives. They
              are paid only salaries.
            </p>
            <p>
              And our only expectation from them is a high level of client
              service.
            </p>
            <p>
              Basic and broad general advice to investors is given in our
              literature on personal investment and finance referred to above.
            </p>
            <p>
              Care is taken to ensure that the mutual fund investments suggested
              are suitable to clients.
            </p>
            <p>
              But we do not do detailed financial planning or offer detailed and
              comprehensive investment advice to individual clients.
            </p>
            <p>
              Only advice incidental to our primary activities is given. So,
              continue with us only if you think that the level of advice you
              get from our firm is sufficient for your needs.
            </p>
          </DisclosureCard>

          {/* === Section 8: Important Links === */}
          <motion.div variants={itemVariants} className="pt-8">
            <div className="flex items-center gap-4 mb-6 md:mb-10">
              <div className="h-8 md:h-10 w-2 bg-[#324CEA] rounded-full" />
              {/* UPDATED: text-xl mobile -> text-4xl desktop */}
              <h2 className="text-xl md:text-4xl font-bold text-white">
                8. Important Links
              </h2>
            </div>

            <p className="text-gray-300 text-sm md:text-lg mb-6 md:mb-8 max-w-4xl">
              Here are links to useful websites of the regulator and association
              of mutual funds and also to the SID, SAI and KIM of the main
              mutual funds with which we actively do business:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              <LinkCard
                title="SEBI Website"
                subtitle="Securities & Exchange Board of India"
                url="https://www.sebi.gov.in/"
                featured
              />
              <LinkCard
                title="AMFI Website"
                subtitle="Association of Mutual Funds in India"
                url="https://www.amfiindia.com/"
                featured
              />
              <LinkCard
                title="SBI Mutual Fund"
                subtitle="SID, SAI & KIM"
                url="https://www.sbimf.com/offer-document-sid-kim"
              />
              <LinkCard
                title="HDFC Mutual Fund"
                subtitle="SID, SAI & KIM"
                url="https://www.hdfcfund.com/investor-services/fund-documents/sid"
              />
              <LinkCard
                title="ICICI Prudential"
                subtitle="SID, SAI & KIM"
                url="https://www.archive.icicipruamc.com/downloads/sid"
              />
              <LinkCard
                title="Nippon India MF"
                subtitle="SID, SAI & KIM"
                url="https://mf.nipponindiaim.com/investor-service/downloads/scheme-information-document"
              />
              <LinkCard
                title="Franklin Templeton"
                subtitle="SID, SAI & KIM"
                url="https://www.franklintempletonindia.com/downloads/fund-documents"
              />
              <LinkCard
                title="Tata Mutual Fund"
                subtitle="SID, SAI & KIM"
                url="https://www.tatamutualfund.com/information-documents/sid"
              />
              <LinkCard
                title="HSBC Mutual Fund"
                subtitle="SID, SAI & KIM"
                url="https://www.assetmanagement.hsbc.co.in/en/mutual-funds/investor-resources?Date=&Cap=&Doc=kim,sid,sai#&module-17=1"
              />
              <LinkCard
                title="DSP Mutual Fund"
                subtitle="SID, SAI & KIM"
                url="https://www.dspim.com/downloads?category=Information%20Documents&sub_category=SID/SAI"
              />
              <LinkCard
                title="Sundaram MF"
                subtitle="SID, SAI & KIM"
                url="https://www.sundarammutual.com/Scheme-Summary-SID"
              />
              <LinkCard
                title="Bandhan MF"
                subtitle="SID & KIM Downloads"
                url="https://bandhanmutual.com/downloads/sid"
              />
              <LinkCard
                title="Motilal Oswal MF"
                subtitle="SID, SAI & KIM Downloads"
                url="https://www.motilaloswalmf.com/download/sid"
              />

              {/* Special Resource */}
              <div className="md:col-span-2 lg:col-span-3">
                <a
                  href="https://www.amfiindia.com/investor-corner/online-center/trackmfinvestment.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col md:flex-row items-center justify-between p-6 md:p-8 rounded-[1.5rem] md:rounded-3xl bg-[#324CEA] border border-[#324CEA] shadow-[0_0_40px_rgba(50,76,234,0.3)] hover:shadow-[0_0_60px_rgba(50,76,234,0.5)] transition-all duration-500 hover:-translate-y-1"
                >
                  <div>
                    <h4 className="text-lg md:text-2xl font-bold text-white mb-2">
                      Monthly Fact Sheets
                    </h4>
                    <p className="text-blue-100 text-sm md:text-lg">
                      Single resource for monthly fact sheets of all mutual
                      funds.
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0 md:ml-8 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white text-[#324CEA] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ExternalLink className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* === UPDATED Sign Off === */}
          <motion.div
            variants={itemVariants}
            className="mt-16 md:mt-20 pt-8 md:pt-10 border-t border-white/10 w-full"
          >
            <div className="flex flex-col items-start">
              <p className="text-gray-500 text-xs md:text-sm font-medium mb-4 md:mb-6">
                For Simplus Wealth Private Limited,
              </p>

              {/* Signature Block */}
              <div>
                <h3 className="text-white font-serif text-lg md:text-2xl italic mb-1">
                  Deepak Krishnamurty Rao
                </h3>
                <p className="text-[#324CEA] text-[10px] md:text-xs font-bold uppercase tracking-widest">
                  Founder & Director
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

// --- Helper Components ---

function DisclosureCard({ number, title, icon: Icon, children }) {
  return (
    <motion.div
      variants={itemVariants}
      // Padding: p-6 mobile -> p-12 desktop
      className="bg-white/5 backdrop-blur-md border border-white/10 p-6 md:p-12 rounded-[1.5rem] md:rounded-[2.5rem] hover:border-[#324CEA]/30 transition-all duration-500 shadow-xl group"
    >
      <div className="flex items-start gap-4 md:gap-5 mb-6 md:mb-8">
        {/* Title: text-xl mobile -> text-3xl desktop */}
        <h2 className="text-xl md:text-3xl font-bold text-white leading-tight">
          <span className="text-gray-500 font-medium mr-3 md:mr-4 opacity-50">
            {number}.
          </span>
          {title}
        </h2>
      </div>
      {/* Body: text-sm mobile -> text-lg desktop */}
      <div className="space-y-4 md:space-y-6 text-gray-300 leading-relaxed text-sm md:text-lg font-normal">
        {children}
      </div>
    </motion.div>
  );
}

function LinkCard({ title, subtitle, url, featured }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group p-5 md:p-6 rounded-2xl md:rounded-3xl border transition-all duration-300 flex items-center justify-between h-full ${
        featured
          ? "bg-gradient-to-br from-gray-800 to-gray-900 border-white/20 hover:border-[#324CEA]/50"
          : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
      }`}
    >
      <div>
        {/* Title: text-base mobile -> text-xl desktop */}
        <h4
          className={`text-base md:text-xl font-bold mb-1 ${
            featured ? "text-white" : "text-gray-200 group-hover:text-white"
          }`}
        >
          {title}
        </h4>
        <p className="text-[10px] md:text-sm text-gray-500 font-medium group-hover:text-[#324CEA] transition-colors">
          {subtitle}
        </p>
      </div>
      <LinkIcon
        className={`w-4 h-4 md:w-5 md:h-5 opacity-50 group-hover:opacity-100 group-hover:text-[#324CEA] transition-all`}
      />
    </a>
  );
}
