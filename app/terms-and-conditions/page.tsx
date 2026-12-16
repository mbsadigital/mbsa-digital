import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata, getTermsGraphJsonLd } from "@/lib/seo";
import { FileCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Terms and Conditions | MBSA Digital",
  description:
    "Terms and conditions for using the MBSA Digital website and our SEO, paid media and website services, including quotes, payment and ownership.",
  path: "/terms-and-conditions",
  keywords: [
    "terms and conditions",
    "MBSA Digital terms",
    "digital marketing agency terms",
    "SEO services terms",
  ],
});

export default function TermsAndConditionsPage() {
  const termsJsonLd = getTermsGraphJsonLd();

  return (
    <main className="min-h-screen bg-stone-50 dark:bg-[#0B1220] py-16 sm:py-24 text-stone-900 dark:text-stone-100 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsJsonLd) }}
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
              <FileCheck className="w-4 h-4" />
              <span>Legal &amp; Website Usage</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-stone-900 dark:text-white tracking-tight">
              Terms and Conditions
            </h1>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Last updated: 16 December 2026
            </p>
          </div>

          <div className="prose dark:prose-invert max-w-none text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed space-y-6">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                1. About these terms
              </h2>
              <p>
                These terms explain the rules for using <strong>mbsadigital.com</strong> and the
                general terms on which MBSA Digital provides its services. Please read them
                carefully. By using our website, you agree to Part A. If you become a client, Part B
                also applies.
              </p>
              <p>
                Client work is also covered by a written proposal, statement of work or agreement that
                sets out the scope, fees and timescales for your project (your
                &ldquo;Agreement&rdquo;). If your Agreement and these terms say different things,
                your Agreement takes priority.
              </p>
              <p>
                Nothing in these terms affects any rights you have by law that cannot be excluded or
                limited, including your statutory rights as a consumer if you are dealing with us for
                purposes outside your trade, business or profession.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                2. About MBSA Digital
              </h2>
              <p>
                MBSA Digital is a search-led digital marketing agency working with businesses in the
                United Kingdom and India.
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
            </section>

            {/* PART A */}
            <div className="pt-4 border-t border-stone-200/80 dark:border-white/10">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA]">
                Part A: Using our website
              </p>
            </div>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white">
                3. Website use
              </h2>
              <p>
                You may use our website to learn about our services and to contact us. When you use
                it, you agree not to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>use it in any way that breaks the law or infringes anyone else&apos;s rights;</li>
                <li>try to gain unauthorised access to the site, its server or any connected system;</li>
                <li>introduce viruses, malware or other harmful code;</li>
                <li>
                  use automated tools to copy large amounts of content or to put an unreasonable load
                  on the site; or
                </li>
                <li>send spam, false information or abusive content through our contact form or other channels.</li>
              </ul>
              <p>
                We aim to keep the website available, but we do not guarantee that it will always be
                available or free from errors. We may update, change or temporarily withdraw any
                part of it without notice.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                4. Website content and accuracy
              </h2>
              <p>
                The content on our website, including blog articles, guides, case studies and
                search-performance examples, is general information. It is not advice for your
                particular situation. We try to keep it accurate and up to date, but search engines
                and digital platforms change often, and some information may become out of date.
              </p>
              <p>
                Case studies and results describe what happened for particular clients at a
                particular time. They do not mean that you will get the same results.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                5. Our intellectual property
              </h2>
              <p>
                The text, graphics, branding, logos, designs and code on our website belong to MBSA
                Digital or are used with permission. You may view the content and share links to it.
                You must not copy, republish or adapt it for commercial use without our written
                permission. Client logos, names and screenshots shown on our website belong to
                their owners.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                6. Third-party services and external links
              </h2>
              <p>
                Our website links to other websites and uses services provided by other companies,
                such as Google. We do not control those websites or services and are not responsible
                for their content, availability or privacy practices. A link does not mean we
                endorse a website.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                7. Suspending or ending access
              </h2>
              <p>
                We may restrict or block access to our website, or to our contact channels, if we
                reasonably believe someone is misusing them or breaking these terms.
              </p>
            </section>

            {/* PART B */}
            <div className="pt-4 border-t border-stone-200/80 dark:border-white/10">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA]">
                Part B: Our services
              </p>
            </div>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white">
                8. Services and service descriptions
              </h2>
              <p>
                We provide digital marketing services including SEO, AI search visibility, paid
                media and pay-per-click advertising, content, social media and digital PR, website
                design and development, analytics and conversion work, and strategic advisory
                services. You can explore our{" "}
                <Link href="/services" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  services
                </Link>{" "}
                and see{" "}
                <Link href="/how-we-work" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  how we work
                </Link>{" "}
                on our website as a general guide. The exact services we provide are those set out
                in your Agreement.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                9. Enquiries and consultations
              </h2>
              <p>
                You can{" "}
                <Link href="/contact" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  contact us
                </Link>{" "}
                through our website, by email, by phone or on WhatsApp. We offer a free initial
                discovery call so that we can understand your business and decide together whether
                we are a good fit. An enquiry or a discovery call does not create a contract or any
                obligation on either side. Ideas shared during a free call are general suggestions
                based on limited information. They are not a full professional recommendation.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                10. How our contract with you is formed
              </h2>
              <p>
                A contract between us starts when you accept our written proposal or sign an
                Agreement (and pay any deposit stated in it). The contract is made up of your
                Agreement and Part B of these terms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                11. Project scope and deliverables
              </h2>
              <p>
                Your Agreement describes what we will deliver, what is not included and any
                assumptions we have made. If you would like to change the scope, please let us
                know. We will explain how the change affects fees and timescales, and we will only
                go ahead once you have agreed in writing. Email is enough.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                12. Your responsibilities as a client
              </h2>
              <p>Good results depend on working together. You agree to:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>give us accurate, complete and timely information;</li>
                <li>provide the access, logins, permissions and approvals we reasonably need, when we need them;</li>
                <li>make sure you own or have permission to use any materials you give us (see section 20);</li>
                <li>review and approve work within a reasonable time;</li>
                <li>
                  keep ownership of, and administrator control over, your own accounts, such as your
                  domain, hosting, website, analytics, Search Console and advertising accounts; and
                </li>
                <li>
                  make sure your business, products, claims and offers comply with the laws and
                  platform rules that apply to you. This includes any rules for regulated sectors
                  such as healthcare, pharmacy or financial services.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                13. No guaranteed results
              </h2>
              <p>
                We will carry out our services with reasonable care and skill. However, search
                engines, AI assistants and advertising platforms are controlled by third parties and
                change how they work without notice. For that reason, we cannot and do not guarantee
                any particular ranking, position, traffic level, number of leads, revenue, return on
                ad spend or appearance in AI-generated answers. Any forecasts or estimates we share
                are our honest view based on the information available at the time. They are not
                promises.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                14. Pricing, quotations and payment
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Our fees are set out in your proposal or Agreement. Quotations are valid for 30
                  days unless they say otherwise.
                </li>
                <li>
                  Prices are shown in pounds sterling (GBP) or Indian rupees (INR), as stated in the
                  quotation. VAT, GST or other applicable taxes are added where they apply.
                </li>
                <li>
                  We will invoice you as set out in your Agreement. Payment is due within the period
                  stated on the invoice or in your Agreement.
                </li>
                <li>
                  Unless your Agreement says otherwise, advertising spend, paid software, stock
                  assets and other third-party costs are not included in our fees. They are either
                  paid by you directly to the provider or charged to you separately with your prior
                  approval.
                </li>
                <li>
                  If an invoice is not paid on time, we may pause work after giving you notice.
                  Where the law allows, we may also claim interest and reasonable recovery costs on
                  late payments.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                15. Project timelines and delays
              </h2>
              <p>
                We will agree timescales with you and do our best to meet them. Timescales are
                estimates unless your Agreement states a fixed deadline. If a delay is caused by
                late information, access or approvals, or by changes you request, the timetable will
                move accordingly. Neither of us is responsible for delays or failures caused by
                events outside our reasonable control, such as platform outages, internet failures,
                natural disasters or government action. If such an event happens, we will tell the
                other party as soon as possible.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                16. Revisions and additional work
              </h2>
              <p>
                Your Agreement states how many rounds of revisions are included. Additional
                revisions, or work outside the agreed scope, will be charged at the rate stated in
                your Agreement (or our standard rate). We will always confirm the cost with you
                before starting.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                17. Cancellation and termination
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Ongoing services (retainers):</strong> either of us may end an ongoing
                  service by giving 30 days&apos; written notice, unless your Agreement sets a
                  minimum term or a different notice period.
                </li>
                <li>
                  <strong>Fixed-scope projects:</strong> if you cancel a project after it has
                  started, you will pay for work completed and costs reasonably committed up to the
                  date of cancellation, along with any cancellation fee stated in your Agreement.
                </li>
                <li>
                  <strong>Serious breach:</strong> either of us may end the contract immediately by
                  written notice if the other seriously breaches it and does not put the breach right
                  within 14 days of being asked to do so.
                </li>
                <li>
                  <strong>On termination:</strong> you will pay for work done up to the end date. We
                  will hand over completed deliverables that have been paid for and return or remove
                  any account access you gave us.
                </li>
              </ul>
              <p>
                If you are a consumer in the UK and you entered into the contract at a distance, for
                example online or by phone, you may have a legal right to cancel within 14 days. We
                will explain this in your Agreement where it applies.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                18. Refunds
              </h2>
              <p>
                Our services involve time and expertise, so fees for work that has already been
                carried out are not normally refundable. Any fees paid in advance for work that has
                not yet started may be refunded or credited as set out in your Agreement. This does
                not affect your legal rights if our services are not provided with reasonable care
                and skill.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                19. Intellectual property in our work
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Your deliverables:</strong> once you have paid in full for them, you will
                  own the final deliverables we create specifically for you, such as written
                  content, designs and website code, unless your Agreement says otherwise.
                </li>
                <li>
                  <strong>Our tools and know-how:</strong> we keep ownership of our pre-existing
                  materials, methods, templates, frameworks, software and general know-how. Where
                  these form part of your deliverables, we give you a licence to use them as part
                  of those deliverables.
                </li>
                <li>
                  <strong>Third-party materials:</strong> fonts, stock images, plugins, themes and
                  other licensed materials remain owned by their providers and are subject to their
                  licence terms.
                </li>
                <li>
                  <strong>Our portfolio:</strong> we may mention you as a client and describe the work
                  in our portfolio or case studies, unless you ask us not to or your Agreement
                  requires prior written approval.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                20. Materials you provide
              </h2>
              <p>
                When you give us text, images, logos, data or other materials, you confirm that you
                own them or have permission to use them, and that using them as you ask will not
                break the law or infringe anyone&apos;s rights. You give us permission to use these
                materials for the purpose of providing our services to you. We may decline to use
                material that we reasonably believe is unlawful or inappropriate.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                21. Confidentiality
              </h2>
              <p>
                Each of us will keep the other&apos;s confidential information private and use it
                only for the purposes of our work together. This does not apply to information that
                is already public, that the receiving party already had or obtained lawfully from
                someone else, or that must be disclosed by law. These obligations continue after our
                work together ends.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                22. Personal data
              </h2>
              <p>
                Our{" "}
                <Link href="/privacy-policy" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  Privacy Policy
                </Link>{" "}
                explains how we handle personal data for our own business. When we process personal
                data on your behalf, for example in your analytics, CRM or advertising accounts, we
                do so as your processor (UK) or Data Processor (India). We will agree written data
                processing terms with you where the law requires them.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                23. Third-party platforms
              </h2>
              <p>
                Much of our work uses platforms owned by other companies, such as Google, Meta,
                Microsoft, WordPress, Shopify and AI search services. Your use of those platforms is
                governed by their own terms. We are not responsible for platform decisions that are
                outside our control, such as algorithm updates, ad disapprovals, account suspensions
                or changes to features and prices.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                24. AI-assisted tools and content
              </h2>
              <p>
                We may use artificial intelligence (AI) tools to help with tasks such as research,
                analysis, drafting and reporting. A member of our team reviews AI-assisted work
                before it is delivered to you. We do not enter your confidential information into AI
                tools that use customer inputs to train their models. AI-generated material can
                contain errors, so please review all content before you publish it, especially any
                factual, medical, legal or financial statements.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                25. Limitation of liability
              </h2>
              <p>
                Nothing in these terms limits or excludes liability for death or personal injury
                caused by negligence, for fraud or fraudulent misrepresentation, or for anything else
                that cannot be limited or excluded by law.
              </p>
              <p>If you are a business client, and subject to the paragraph above:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  we are not liable for loss of profits, revenue, business, goodwill or data, or for
                  any indirect or consequential loss; and
                </li>
                <li>
                  our total liability arising from or in connection with our services is limited to
                  the fees you paid us under the relevant Agreement in the 12 months before the
                  event giving rise to the claim.
                </li>
              </ul>
              <p>
                If you are a consumer, we are responsible for loss or damage you suffer that is a
                foreseeable result of our breaking these terms or failing to use reasonable care and
                skill. We are not responsible for loss or damage that was not foreseeable.
              </p>
              <p>
                Our website is provided free of charge for general information. To the extent the
                law allows, we are not liable for any loss arising from your reliance on its content.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                26. Indemnity
              </h2>
              <p>
                If you are a business client, you agree to compensate us for reasonable losses,
                costs and expenses we incur as a result of a third-party claim arising from
                materials you provided, instructions you gave us, or your breach of section 12 or
                section 20. This does not apply to the extent the claim was caused by our own fault.
              </p>
            </section>

            {/* GENERAL */}
            <div className="pt-4 border-t border-stone-200/80 dark:border-white/10">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA]">
                General
              </p>
            </div>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white">
                27. Changes to these terms
              </h2>
              <p>
                We may update these terms from time to time. The version on our website at the time
                you use it applies to your use of the website. Changes will not affect an Agreement
                already in place unless we both agree in writing.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                28. Other important terms
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>If a court finds that any part of these terms cannot be enforced, the rest will continue to apply.</li>
                <li>If we delay in enforcing these terms, we can still enforce them later.</li>
                <li>You may not transfer your rights under a contract with us without our written consent.</li>
                <li>Only you and MBSA Digital have rights under these terms and your Agreement.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                29. Governing law and jurisdiction
              </h2>
              <p>
                These terms, and any dispute arising from them, are governed by the laws of England
                and Wales (for UK engagements) and the applicable laws of India (for Indian
                engagements), as specified in your Agreement, and the courts of England and Wales
                or Vadodara, Gujarat (India) respectively have jurisdiction. If you are a consumer,
                you keep the protection of the mandatory laws of the country where you live and may
                bring proceedings in your local courts.
              </p>
              <p>
                If a dispute arises, please contact us first. Most problems can be resolved quickly
                through a conversation.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-stone-900 dark:text-white pt-2">
                30. Contact us
              </h2>
              <p>
                If you have any questions about these terms, please email{" "}
                <a
                  href="mailto:mbsadigitalsolutions@gmail.com"
                  className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline"
                >
                  mbsadigitalsolutions@gmail.com
                </a>
                , call us on +44 7393 107859 (UK) or +91 95746 96932 (India), or reach out via our{" "}
                <Link href="/contact" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  contact page
                </Link>
                .
              </p>
              <p className="pt-2">
                Related pages:{" "}
                <Link href="/privacy-policy" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  Privacy Policy
                </Link>{" "}
                ·{" "}
                <Link href="/cookies-policy" className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline">
                  Cookies Policy
                </Link>
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
