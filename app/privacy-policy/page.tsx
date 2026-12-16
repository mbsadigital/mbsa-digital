import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata, getPrivacyPolicyGraphJsonLd } from "@/lib/seo";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy | MBSA Digital",
  description:
    "Read the MBSA Digital privacy policy: what personal data we collect, why we use it, how long we keep it and your rights in the UK and India.",
  path: "/privacy-policy",
  keywords: [
    "privacy policy",
    "MBSA Digital privacy policy",
    "personal data",
    "data protection rights UK and India",
  ],
});

const LAWFUL_BASES = [
  {
    what: "Reply to your enquiry and arrange a call",
    data: "Contact details, message",
    basis: "Steps you ask us to take before a contract; legitimate interests in answering people who contact us",
  },
  {
    what: "Prepare audits, proposals and quotes",
    data: "Business information you share",
    basis: "Steps you ask us to take before a contract",
  },
  {
    what: "Deliver our services and manage our relationship with clients",
    data: "Client contact details, project information, account access",
    basis: "Performance of a contract",
  },
  {
    what: "Send invoices and keep financial records",
    data: "Billing details",
    basis: "Legal obligation",
  },
  {
    what: "Understand how our website is used",
    data: "Analytics data",
    basis: "Your consent",
  },
  {
    what: "Keep the website and contact form secure and free of spam",
    data: "Technical data",
    basis: "Legitimate interests in protecting our website",
  },
  {
    what: "Send marketing emails, if we start doing so",
    data: "Name, email address",
    basis: "Your consent or, for existing clients, legitimate interests where the law allows",
  },
  {
    what: "Deal with legal claims and meet regulatory requirements",
    data: "Relevant records",
    basis: "Legal obligation; legitimate interests",
  },
];

const SERVICE_PROVIDERS = [
  {
    provider: "Google (Gmail)",
    purpose: "Email",
    location: "Global data centres, including the United States",
  },
  {
    provider: "Google (Analytics 4 and Tag Manager)",
    purpose: "Website analytics, only with your consent",
    location: "Global data centres, including the United States",
  },
  {
    provider: "Google (reCAPTCHA)",
    purpose: "Spam protection on the contact form",
    location: "Global data centres, including the United States",
  },
  {
    provider: "Vercel",
    purpose: "Website hosting and delivery",
    location: "Global edge network, including the United Kingdom, India and the United States",
  },
  {
    provider: "WhatsApp (Meta)",
    purpose: "Messaging, only if you choose to contact us this way",
    location: "Global, under Meta's terms",
  },
  {
    provider: "Accounting or invoicing software",
    purpose: "Invoices and financial records for clients",
    location: "United Kingdom / India",
  },
];

const RETENTION_PERIODS = [
  {
    type: "Enquiries that do not lead to work with us",
    period: "Up to 24 months from our last contact with you",
  },
  {
    type: "Client contracts, project records and correspondence",
    period: "Up to 6 years after the engagement ends",
  },
  {
    type: "Invoices and accounting records",
    period: "As long as UK and Indian tax and company law requires (6 years in the UK and 8 years in India)",
  },
  {
    type: "Google Analytics data",
    period: "14 months, as set in our Google Analytics account",
  },
  {
    type: "Website server logs",
    period: "Retained according to our hosting provider's standard log retention period",
  },
  {
    type: "Information saved in your browser (cookie choices, theme, remembered form details)",
    period: "Until you clear it or change your settings",
  },
];

export default function PrivacyPolicyPage() {
  const privacyJsonLd = getPrivacyPolicyGraphJsonLd();

  return (
    <main className="min-h-screen bg-stone-50 dark:bg-[#0B1220] py-16 sm:py-24 text-stone-900 dark:text-stone-100 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyJsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#2563EB] dark:text-[#60A5FA] mb-8 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="bg-white dark:bg-[#111B2E] rounded-3xl p-6 sm:p-10 md:p-12 border border-stone-200/80 dark:border-white/10 shadow-sm space-y-8">
          <div className="space-y-3 border-b border-stone-100 dark:border-white/5 pb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#2563EB] dark:text-[#60A5FA] text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Data Protection &amp; Privacy</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-stone-900 dark:text-white tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Last updated: 16 December 2026
            </p>
          </div>

          <div className="prose dark:prose-invert max-w-none text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed space-y-6">
            <p>
              This policy explains what personal data MBSA Digital collects, why we collect it, how
              we look after it and the choices you have. It applies when you visit{" "}
              <strong>mbsadigital.com</strong>, get in touch with us, or work with us as a client.
              We have tried to write it in plain English. If anything is unclear, please ask us.
            </p>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                1. Scope of this policy
              </h2>
              <p>
                This policy covers personal data that we handle for our own business: our website,
                enquiries, proposals and client relationships in the United Kingdom, India and
                anywhere else we work.
              </p>
              <p>
                It does not cover the websites, advertising accounts or customer data of our
                clients. Each client is responsible for its own privacy notice. When we handle
                personal data on a client&apos;s behalf, we follow that client&apos;s instructions
                under our agreement with them.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                2. Who we are
              </h2>
              <p>
                MBSA Digital is a search-led digital marketing agency working with businesses in the
                United Kingdom and India. Our services include search engine optimisation (SEO), AI
                search visibility, paid media, content, websites and analytics.
              </p>

              <div className="not-prose overflow-x-auto rounded-2xl border border-stone-200 dark:border-white/10">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <tbody className="divide-y divide-stone-200/80 dark:divide-white/10">
                    <tr>
                      <th className="p-3 sm:p-3.5 bg-stone-50 dark:bg-white/[0.04] font-bold text-stone-900 dark:text-white w-44 sm:w-56">
                        Trading name
                      </th>
                      <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300">
                        MBSA Digital (MBSA Digital Solutions)
                      </td>
                    </tr>
                    <tr>
                      <th className="p-3 sm:p-3.5 bg-stone-50 dark:bg-white/[0.04] font-bold text-stone-900 dark:text-white">
                        Operating regions
                      </th>
                      <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300">
                        Vadodara, Gujarat (India) &amp; London (United Kingdom)
                      </td>
                    </tr>
                    <tr>
                      <th className="p-3 sm:p-3.5 bg-stone-50 dark:bg-white/[0.04] font-bold text-stone-900 dark:text-white">
                        Email
                      </th>
                      <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300">
                        <a
                          href="mailto:mbsadigitalsolutions@gmail.com"
                          className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline"
                        >
                          mbsadigitalsolutions@gmail.com
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <th className="p-3 sm:p-3.5 bg-stone-50 dark:bg-white/[0.04] font-bold text-stone-900 dark:text-white">
                        Phone
                      </th>
                      <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300">
                        UK: +44 7393 107859 &nbsp;|&nbsp; India: +91 95746 96932
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                For the personal data described in this policy, we decide how and why it is used.
                Under UK data protection law this makes us a &ldquo;controller&rdquo;. Under
                India&apos;s Digital Personal Data Protection Act, 2023 (the DPDP Act) it makes us
                a &ldquo;Data Fiduciary&rdquo;. In this policy, &ldquo;we&rdquo;, &ldquo;us&rdquo;
                and &ldquo;our&rdquo; mean MBSA Digital, and &ldquo;you&rdquo; means the person
                whose data we are handling.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                3. The personal data we collect
              </h2>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  3.1 Information you give us
                </h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Contact form:</strong> your name, work email address, phone or WhatsApp
                    number (optional), company (optional), website (optional), the kind of help you
                    need, the service you are interested in, an approximate monthly budget (optional)
                    and your message.
                  </li>
                  <li>
                    <strong>Email, phone and WhatsApp:</strong> whatever you choose to share when
                    you contact us directly.
                  </li>
                  <li>
                    <strong>Discovery calls and proposals:</strong> notes about your business, your
                    goals and your current marketing.
                  </li>
                  <li>
                    <strong>Clients:</strong> names and contact details of the people we work with,
                    billing details, and the information we need to deliver the work. This can
                    include access you give us to tools such as Google Search Console, Google
                    Analytics, Google Business Profile or advertising accounts.
                  </li>
                </ul>
                <p>
                  Please do not send us sensitive information, such as health details or financial
                  account numbers, through our contact form. We do not need it to answer an enquiry.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  3.2 Information collected automatically
                </h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Analytics (only if you allow it):</strong> if you accept analytics
                    cookies, Google Analytics 4 records how the site is used. This includes pages
                    viewed, time spent, approximate location, device and browser type, the site that
                    referred you and actions such as clicking a contact link. See section 8.
                  </li>
                  <li>
                    <strong>Technical data:</strong> like any website, our hosting provider (Vercel)
                    processes technical information such as your IP address, browser details and the
                    time of each request. This is how the site is delivered and kept secure.
                  </li>
                  <li>
                    <strong>Settings stored on your device:</strong> the site remembers your cookie
                    choices and whether you prefer the light or dark theme. If you tick
                    &ldquo;Remember my details on this device&rdquo;, your browser saves the details
                    you entered so that the form is filled in next time. This information stays in
                    your own browser until you submit or clear it. You can delete it by clearing
                    this site&apos;s data in your browser settings.
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  3.3 Information from other sources
                </h3>
                <p>
                  Sometimes we receive your details from a colleague or another person who
                  recommends us. Before a call, we may also look at public business information,
                  such as your company website or professional profile, so that the conversation is
                  useful to you.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                4. How and why we use personal data
              </h2>
              <p>
                We only use personal data where we have a clear reason and a legal basis. The table
                below shows our main purposes and the legal basis we rely on under UK data
                protection law.
              </p>

              <div className="not-prose overflow-x-auto rounded-2xl border border-stone-200 dark:border-white/10">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-stone-100 dark:bg-white/[0.06] text-stone-900 dark:text-white font-bold">
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">What we do</th>
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">Data involved</th>
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">Legal basis (UK)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200/80 dark:divide-white/10">
                    {LAWFUL_BASES.map((row) => (
                      <tr key={row.what} className="hover:bg-stone-50/70 dark:hover:bg-white/[0.02]">
                        <td className="p-3 sm:p-3.5 font-medium text-stone-900 dark:text-white">{row.what}</td>
                        <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300">{row.data}</td>
                        <td className="p-3 sm:p-3.5 text-stone-600 dark:text-stone-300">{row.basis}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p>
                <strong>If you are in India:</strong> we process your personal data either with your
                consent or for a &ldquo;legitimate use&rdquo; allowed by section 7 of the DPDP Act.
                For example, when you send us an enquiry, you give us your details for a specific
                purpose, which is getting a reply. When we rely on consent, we tell you the purpose
                first and you can withdraw your consent at any time (see section 15).
              </p>
              <p>
                We do not use personal data to make decisions about you that are based only on
                automated processing and that have legal or similarly significant effects.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                5. Contact form and enquiries
              </h2>
              <p>
                Before you send the contact form, you agree that we may use your details to respond
                to your enquiry. We use the information only to reply, to arrange a discovery call
                and to follow up on what you asked about. Sending an enquiry does not add you to a
                marketing list.
              </p>
              <p>
                Our form is protected by Google reCAPTCHA, which helps us filter out spam and
                automated submissions. reCAPTCHA collects information about your device and how you
                interact with the page, and Google&apos;s Privacy Policy and Terms of Service apply
                to it.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                6. Communicating with clients and contacts
              </h2>
              <p>
                We mainly communicate by email, phone, WhatsApp and video call. If you message us on
                WhatsApp, WhatsApp is provided by Meta and its own terms and privacy policy apply to
                your use of it. Please choose the channel you are comfortable with. We are happy to
                use email instead.
              </p>
              <p>
                When a client gives us access to their accounts, such as Google Analytics, Search
                Console or advertising platforms, we use that access only to deliver the agreed
                work. The client keeps ownership of those accounts and can remove our access at any
                time.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                7. Marketing communications
              </h2>
              <p>
                We do not currently run a newsletter or mailing list on this website. If we
                introduce one, we will ask for your permission where the law requires it. Every
                marketing email will include a simple way to unsubscribe. You can also ask us to
                stop at any time by emailing us, and we will not charge you for opting out.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                8. Cookies, analytics and website performance
              </h2>
              <p>
                We use a small number of cookies and similar technologies. Some are needed for the
                site to work. Others, such as Google Analytics, are only switched on if you agree.
                We use Google Tag Manager to load Google Analytics 4, and Google Consent Mode to
                pass your cookie choices to Google&apos;s tags.
              </p>
              <p>
                Google Analytics helps us see which pages are useful and where the site can be
                improved. We use the reports to understand overall trends, not to identify
                individual visitors. Google processes this data for us under its data processing
                terms.
              </p>
              <p>
                You can change your choices at any time. Our{" "}
                <Link href="/cookies-policy" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  Cookies Policy
                </Link>{" "}
                lists the cookies we use and explains how to manage them.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                9. Service providers we use
              </h2>
              <p>
                We use trusted service providers to run our business. They may only use personal
                data to provide their service to us.
              </p>

              <div className="not-prose overflow-x-auto rounded-2xl border border-stone-200 dark:border-white/10">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-stone-100 dark:bg-white/[0.06] text-stone-900 dark:text-white font-bold">
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">Provider</th>
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">What they do for us</th>
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">Where data may be processed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200/80 dark:divide-white/10">
                    {SERVICE_PROVIDERS.map((row) => (
                      <tr key={row.provider} className="hover:bg-stone-50/70 dark:hover:bg-white/[0.02]">
                        <td className="p-3 sm:p-3.5 font-medium text-stone-900 dark:text-white">{row.provider}</td>
                        <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300">{row.purpose}</td>
                        <td className="p-3 sm:p-3.5 text-stone-600 dark:text-stone-300">{row.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                10. When we share personal data
              </h2>
              <p>
                We do not sell, rent or trade personal data. We share it only when we need to, for
                example:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>with the service providers listed in section 9;</li>
                <li>between the members of our team in the UK and India who need it to help you;</li>
                <li>with professional advisers, such as accountants or lawyers, under a duty of confidentiality;</li>
                <li>with courts, regulators, tax authorities or law enforcement when the law requires us to; and</li>
                <li>
                  with a buyer or successor if our business is reorganised or sold. Your data would
                  continue to be protected in the way this policy describes.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                11. International data transfers
              </h2>
              <p>
                We work across the United Kingdom and India, so personal data may be accessed from
                both countries. Some of our providers, including Google, may also process data in
                other countries such as the United States.
              </p>
              <p>
                When personal data leaves the UK, we make sure a lawful transfer mechanism is in
                place. This may be a UK &ldquo;adequacy&rdquo; decision (including the UK Extension
                to the EU–US Data Privacy Framework where the recipient is certified) or the
                International Data Transfer Agreement or Addendum approved by the UK Information
                Commissioner. Where personal data is transferred to India, we rely on appropriate
                contractual safeguards such as the ICO&apos;s International Data Transfer
                Agreement.
              </p>
              <p>
                For data covered by the DPDP Act, we will only transfer personal data outside India
                in line with section 16 of that Act and any restrictions the Government of India
                notifies.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                12. How long we keep personal data
              </h2>
              <p>
                We keep personal data only for as long as we need it for the purposes in this
                policy, or for as long as the law requires. After that, we delete it or make it
                anonymous.
              </p>

              <div className="not-prose overflow-x-auto rounded-2xl border border-stone-200 dark:border-white/10">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-stone-100 dark:bg-white/[0.06] text-stone-900 dark:text-white font-bold">
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">Type of data</th>
                      <th className="p-3 sm:p-3.5 border-b border-stone-200 dark:border-white/10">How long we keep it</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200/80 dark:divide-white/10">
                    {RETENTION_PERIODS.map((row) => (
                      <tr key={row.type} className="hover:bg-stone-50/70 dark:hover:bg-white/[0.02]">
                        <td className="p-3 sm:p-3.5 font-medium text-stone-900 dark:text-white">{row.type}</td>
                        <td className="p-3 sm:p-3.5 text-stone-600 dark:text-stone-300">{row.period}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p>
                If the law requires us to keep certain records, logs or traffic data for a minimum
                period, including under India&apos;s DPDP Rules, we keep them for that period. We
                may also keep information for longer if we need it to deal with a dispute or legal
                claim.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                13. Keeping your data secure
              </h2>
              <p>
                We take reasonable technical and organisational steps to protect personal data from
                loss, misuse and unauthorised access. These include encrypted (HTTPS) connections to
                our website, limiting access to people who need it and protecting our business
                accounts with strong passwords and two-step verification. No system is completely
                secure, so please contact us straight away if you think your information has been
                put at risk.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                14. Your privacy rights
              </h2>
              <p>
                Your rights depend on where you live and on which law applies. We will not charge
                you for making a request unless the law allows a fee, for example when a request is
                clearly unfounded or excessive.
              </p>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  14.1 If you are in the United Kingdom (or the EEA)
                </h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong>Access:</strong> ask for a copy of the personal data we hold about you.</li>
                  <li><strong>Rectification:</strong> ask us to correct inaccurate or incomplete data.</li>
                  <li><strong>Erasure:</strong> ask us to delete your data in certain circumstances.</li>
                  <li><strong>Restriction:</strong> ask us to limit how we use your data while a concern is resolved.</li>
                  <li>
                    <strong>Objection:</strong> object to our use of your data based on legitimate
                    interests. You can object to direct marketing at any time.
                  </li>
                  <li>
                    <strong>Portability:</strong> ask for data you gave us in a commonly used
                    electronic format, where processing is based on consent or a contract and is
                    carried out by automated means.
                  </li>
                  <li>
                    <strong>Withdraw consent:</strong> where we rely on consent, you can withdraw it
                    at any time. This does not affect anything we did before you withdrew it.
                  </li>
                </ul>
                <p>
                  We normally reply within one month. If a request is complex, we may extend this by
                  up to two further months and will tell you why.
                </p>
                <p>
                  <strong>Complaints:</strong> if you are unhappy with how we have handled your
                  personal data, please contact us first so that we can try to put it right. We will
                  acknowledge your complaint within 30 days and keep you updated. You also have the
                  right to complain to the UK Information Commissioner&apos;s Office (ICO) at{" "}
                  <a
                    href="https://ico.org.uk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                  >
                    ico.org.uk
                  </a>{" "}
                  or on 0303 123 1113. If you are in the EEA, you can contact your local data
                  protection authority.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  14.2 If you are in India
                </h3>
                <p>Under the DPDP Act, you have the right to:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Access information:</strong> get a summary of the personal data we
                    process about you, the processing we carry out, and the other Data Fiduciaries
                    and Data Processors we have shared it with.
                  </li>
                  <li>
                    <strong>Correction and erasure:</strong> ask us to correct, complete or update
                    your data, or to erase data we no longer need, unless the law requires us to
                    keep it.
                  </li>
                  <li>
                    <strong>Grievance redressal:</strong> raise a concern with us and receive a
                    response. We will respond within 30 days (and always within the maximum period
                    set by the DPDP Rules).
                  </li>
                  <li>
                    <strong>Nominate:</strong> name another person to exercise your rights if you
                    die or become unable to do so.
                  </li>
                  <li>
                    <strong>Withdraw consent:</strong> withdraw consent you have given as easily as
                    you gave it.
                  </li>
                </ul>
                <p>
                  If you are not satisfied with our response to a grievance, you can approach the
                  Data Protection Board of India once you have used our grievance process.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white">
                  14.3 How to make a request
                </h3>
                <p>
                  Email{" "}
                  <a
                    href="mailto:mbsadigitalsolutions@gmail.com?subject=Privacy%20request"
                    className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline"
                  >
                    mbsadigitalsolutions@gmail.com
                  </a>{" "}
                  with the subject line &ldquo;Privacy request&rdquo; and tell us what you would
                  like us to do. We may need to confirm your identity before we act on a request.
                  This protects you from someone else trying to access your information.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                15. Withdrawing consent and managing preferences
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Cookies and analytics:</strong> use the cookie settings link in our
                  website footer (or visit our{" "}
                  <Link href="/cookies-policy" className="text-[#2563EB] dark:text-[#60A5FA] hover:underline">
                    Cookies Policy
                  </Link>
                  ) to change your choices at any time.
                </li>
                <li>
                  <strong>Marketing emails:</strong> use the unsubscribe link in any marketing
                  email, or email us.
                </li>
                <li>
                  <strong>Anything else:</strong> email us and we will update your preferences.
                </li>
              </ul>
              <p>
                If you withdraw consent, we will stop the processing that relied on it within a
                reasonable time. Withdrawing consent does not make earlier processing unlawful.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                16. Children&apos;s personal data
              </h2>
              <p>
                Our website and services are intended for businesses and adults. They are not aimed
                at children, and we do not knowingly collect personal data from anyone under 18. If
                you believe a child has sent us personal data, please contact us and we will delete
                it.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                17. Personal data breaches
              </h2>
              <p>
                If a security incident affects personal data, we will act quickly to contain it,
                assess the risk and fix the cause. Where UK law requires it, we will report the
                breach to the ICO within 72 hours of becoming aware of it. Where there is a high risk
                to the people affected, we will also tell them without undue delay. Where the DPDP
                Act applies, we will inform the Data Protection Board of India and the affected
                people in the way and within the time the DPDP Rules require.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                18. Links to other websites
              </h2>
              <p>
                Our website links to other sites, including social media profiles, client websites
                and Google services. We are not responsible for how those sites handle personal
                data. Please read their privacy policies before you share information with them.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                19. Changes to this policy
              </h2>
              <p>
                We may update this policy when our services, our tools or the law change. The date
                at the top shows when it was last revised. If we make a significant change, we will
                make it clear on our website and, where appropriate, contact you directly.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                20. Contact us about privacy
              </h2>
              <p>
                If you have a question, a request or a complaint about this policy or your personal
                data, please{" "}
                <Link href="/contact" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  contact us
                </Link>
                :
              </p>

              <div className="not-prose overflow-x-auto rounded-2xl border border-stone-200 dark:border-white/10">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <tbody className="divide-y divide-stone-200/80 dark:divide-white/10">
                    <tr>
                      <th className="p-3 sm:p-3.5 bg-stone-50 dark:bg-white/[0.04] font-bold text-stone-900 dark:text-white w-44 sm:w-56">
                        Privacy contact
                      </th>
                      <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300">
                        MBSA Digital Privacy &amp; Compliance Team
                      </td>
                    </tr>
                    <tr>
                      <th className="p-3 sm:p-3.5 bg-stone-50 dark:bg-white/[0.04] font-bold text-stone-900 dark:text-white">
                        Email
                      </th>
                      <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300">
                        <a
                          href="mailto:mbsadigitalsolutions@gmail.com?subject=Privacy%20request"
                          className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline"
                        >
                          mbsadigitalsolutions@gmail.com
                        </a>{" "}
                        (subject: &ldquo;Privacy request&rdquo;)
                      </td>
                    </tr>
                    <tr>
                      <th className="p-3 sm:p-3.5 bg-stone-50 dark:bg-white/[0.04] font-bold text-stone-900 dark:text-white">
                        Phone &amp; WhatsApp
                      </th>
                      <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300">
                        UK: +44 7393 107859 &nbsp;|&nbsp; India: +91 95746 96932
                      </td>
                    </tr>
                    <tr>
                      <th className="p-3 sm:p-3.5 bg-stone-50 dark:bg-white/[0.04] font-bold text-stone-900 dark:text-white">
                        Grievance Officer (India)
                      </th>
                      <td className="p-3 sm:p-3.5 text-stone-700 dark:text-stone-300">
                        MBSA Digital Grievance Officer — mbsadigitalsolutions@gmail.com (Vadodara, Gujarat)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="pt-2">
                Related pages:{" "}
                <Link href="/cookies-policy" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  Cookies Policy
                </Link>{" "}
                ·{" "}
                <Link href="/terms-and-conditions" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  Terms and Conditions
                </Link>
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
