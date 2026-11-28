
import "./Terms.css";

const sections = [
  {
    title: "1. Introduction and Acceptance",
    content: (
      <>
        <p>
          Welcome to Zento. These Terms and Conditions govern your access to
          and use of the Zento website, digital solutions, software products
          and services provided by Zento.
        </p>
        <p>
          By accessing our website, requesting our services, creating an
          account or using any Zento product, you agree to these Terms. If
          you do not agree, you should discontinue the relevant use.
        </p>
        <p>
          These Terms apply to individuals, businesses, organisations and
          other users who interact with Zento.
        </p>
      </>
    ),
  },
  {
    title: "2. About Zento",
    content: (
      <>
        <p>
          Zento provides business automation and digital solutions designed
          to help businesses and organisations improve their operations,
          manage activities and use technology more effectively.
        </p>
        <p>Our offerings may include:</p>
        <ul>
          <li>Website design and development.</li>
          <li>Business automation and digital transformation services.</li>
          <li>E-commerce and business management solutions.</li>
          <li>Software products and management systems.</li>
          <li>Technical support, maintenance and related services.</li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Use of the Zento Website",
    content: (
      <>
        <p>
          You may use our website to learn about Zento, explore our services,
          submit enquiries and access information about our digital solutions.
        </p>
        <p>You agree not to:</p>
        <ul>
          <li>Use the website for unlawful or fraudulent activities.</li>
          <li>Attempt to gain unauthorised access to our systems.</li>
          <li>Disrupt or interfere with the website or its functionality.</li>
          <li>Submit false, misleading or harmful information.</li>
          <li>Copy or misuse website content without permission.</li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Zento Services and Client Agreements",
    content: (
      <>
        <p>
          Zento may provide customised services such as website development,
          software development, automation and other digital solutions.
        </p>
        <p>
          The scope, price, deliverables, timelines and responsibilities for
          a particular project will be communicated and agreed upon separately
          with the client.
        </p>
        <p>
          Where a separate proposal, quotation or service agreement exists,
          its specific terms will apply to that project alongside these Terms.
          If there is a conflict, the specific written agreement will take
          precedence for that project.
        </p>
        <p>
          Clients are responsible for providing accurate information,
          necessary materials, feedback and approvals required for their
          projects.
        </p>
      </>
    ),
  },
  {
    title: "5. Zento VendorOS",
    content: (
      <>
        <p>
          Zento VendorOS is a business and sales management solution designed
          to support vendors with activities such as product and inventory
          management, order tracking, sales records, expenses and reporting.
        </p>
        <p>By using VendorOS, you agree that:</p>
        <ul>
          <li>
            You are responsible for the accuracy of the business, product,
            order, payment and expense information you enter.
          </li>
          <li>
            You are responsible for maintaining the confidentiality of your
            login details and account access.
          </li>
          <li>
            You will use the system only for lawful business activities.
          </li>
          <li>
            You remain responsible for your actual business transactions,
            customer relationships, stock and financial decisions.
          </li>
          <li>
            You will not attempt to exploit, disrupt, reverse engineer or
            gain unauthorised access to the platform.
          </li>
        </ul>
        <p>
          VendorOS features, plans, pricing and availability may change.
          Applicable subscription fees and plan details will be presented
          before a purchase or subscription.
        </p>
        <p>
          VendorOS provides tools for recording and managing business
          activities. It does not guarantee sales, profits, business growth
          or the accuracy of information entered by users.
        </p>
      </>
    ),
  },
  {
    title: "6. Zento SchoolOS",
    content: (
      <>
        <p>
          Zento SchoolOS is an education management solution being developed
          to support school administration and related activities.
        </p>
        <p>
          Its features, availability, access conditions and pricing may change
          during development and after release.
        </p>
        <p>
          Access to development versions, demonstrations or testing
          environments does not constitute a guarantee of a completed
          product or uninterrupted production service.
        </p>
        <p>
          Schools and authorised users are responsible for ensuring that
          information they submit, including student and staff information,
          is accurate and handled with appropriate authority and lawful
          permissions.
        </p>
        <p>
          Zento will communicate applicable access and usage conditions when
          SchoolOS becomes available for use.
        </p>
      </>
    ),
  },
  {
    title: "7. Accounts and Security",
    content: (
      <>
        <p>
          Certain Zento services and products may require you to create an
          account or provide registration information.
        </p>
        <p>You agree to:</p>
        <ul>
          <li>Provide accurate and up-to-date information.</li>
          <li>Keep your login credentials confidential.</li>
          <li>Notify Zento if you suspect unauthorised account access.</li>
          <li>Accept responsibility for activities performed through your account, where permitted by law.</li>
        </ul>
        <p>
          Zento may restrict or suspend access where there is reasonable
          evidence of misuse, security risks or violations of these Terms.
        </p>
      </>
    ),
  },
  {
    title: "8. Payments, Subscriptions and Refunds",
    content: (
      <>
        <p>
          Some Zento services and products may require payment, including
          project fees, subscriptions or other charges.
        </p>
        <p>
          Applicable prices, payment schedules, subscription periods and
          other charges will be communicated before payment.
        </p>
        <p>
          Any refund, cancellation, renewal or subscription change will be
          governed by the specific terms communicated for the relevant
          service or product.
        </p>
        <p>
          You should review the applicable payment terms before completing
          a transaction.
        </p>
      </>
    ),
  },
  {
    title: "9. Intellectual Property",
    content: (
      <>
        <p>
          Unless otherwise agreed in writing, Zento retains its rights in
          its brand identity, logos, website content, software, platform
          designs, code, documentation and other materials developed or
          owned by Zento.
        </p>
        <p>
          You may not reproduce, distribute, modify, sell or commercially
          exploit Zento-owned materials without prior written permission.
        </p>
        <p>
          Ownership and usage rights for work created specifically for a
          client will be governed by the relevant project agreement.
        </p>
        <p>
          You retain responsibility for ensuring that materials you provide
          to Zento do not infringe another party's rights.
        </p>
      </>
    ),
  },
  {
    title: "10. Privacy and Personal Information",
    content: (
      <>
        <p>
          Zento may collect and process information when you visit our
          website, contact us, request services or use our products.
        </p>
        <p>
          Our handling of personal information is explained in our{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>
        <p>
          You should review the Privacy Policy to understand how information
          may be collected, used, stored and protected.
        </p>
      </>
    ),
  },
  {
    title: "11. Third-Party Services",
    content: (
      <>
        <p>
          Some Zento services or products may rely on third-party tools,
          platforms, hosting providers, payment processors or integrations.
        </p>
        <p>
          Those services may have their own terms, privacy policies and
          operational requirements. Zento does not control every aspect of
          third-party services and is not responsible for their independent
          policies or actions.
        </p>
      </>
    ),
  },
  {
    title: "12. Availability and Maintenance",
    content: (
      <>
        <p>
          Zento aims to make its website and digital products available
          reliably. However, uninterrupted access cannot be guaranteed.
        </p>
        <p>
          Access may occasionally be affected by maintenance, upgrades,
          technical issues, security incidents, internet connectivity,
          third-party outages or circumstances beyond our reasonable control.
        </p>
        <p>
          Zento may update, modify, suspend or discontinue features where
          reasonably necessary.
        </p>
      </>
    ),
  },
  {
    title: "13. Limitation of Liability",
    content: (
      <>
        <p>
          To the extent permitted by applicable law, Zento will not be liable
          for indirect, incidental or consequential losses arising from the
          use of, or inability to use, our website, services or products.
        </p>
        <p>
          Zento is not responsible for losses caused by inaccurate information
          supplied by users, unauthorised access resulting from compromised
          user credentials, third-party service failures or misuse of our
          products.
        </p>
        <p>
          Nothing in these Terms excludes or limits liability where doing so
          would be unlawful.
        </p>
      </>
    ),
  },
  {
    title: "14. Suspension and Termination",
    content: (
      <>
        <p>
          Zento may suspend or terminate access to a website feature, account
          or product where necessary to address security concerns, unlawful
          activity, misuse, non-payment or a material breach of these Terms.
        </p>
        <p>
          Where reasonably possible, Zento may provide notice and an
          opportunity to resolve the issue before restricting access.
        </p>
        <p>
          Any outstanding payment obligations or provisions that are intended
          to continue after termination will remain applicable.
        </p>
      </>
    ),
  },
  {
    title: "15. Changes to These Terms",
    content: (
      <>
        <p>
          Zento may update these Terms from time to time to reflect changes
          in our services, products, business operations or legal requirements.
        </p>
        <p>
          Updated Terms will be published on this page with a revised
          effective date. Continued use of the relevant services after
          changes take effect constitutes acceptance of the updated Terms,
          to the extent permitted by law.
        </p>
      </>
    ),
  },
  {
    title: "16. Governing Law",
    content: (
      <>
        <p>
          These Terms are intended to be governed by the laws of the Federal
          Republic of Nigeria, subject to any mandatory legal protections
          that apply to you.
        </p>
        <p>
          Any dispute arising from these Terms should first be addressed
          through good-faith communication between the parties. This does
          not prevent either party from pursuing remedies available under
          applicable law.
        </p>
      </>
    ),
  },
  {
    title: "17. Contact Zento",
    content: (
      <>
        <p>
          If you have questions about these Terms, you can contact Zento
          through our contact page or by email.
        </p>
        <p>
          Email: <a href="mailto:zentoautomation@gmail.com">zentoautomation@gmail.com</a>
        </p>
        <p>
          Website: <a href="/">zentoautomation.com.ng</a>
        </p>
      </>
    ),
  },
];

function Terms() {
  return (
    <main className="terms-page">
      <section className="terms-hero">
        <div className="terms-container">
          <span className="terms-eyebrow">LEGAL INFORMATION</span>
          <h1>Terms & Conditions</h1>
          <p>
            The terms that guide your use of Zento's website, services
            and digital solutions.
          </p>
          <span className="terms-updated">
            Effective date: 28 November 2026
          </span>
        </div>
      </section>

      <section className="terms-content-section">
        <div className="terms-container terms-layout">
          <aside className="terms-sidebar">
            <span>ON THIS PAGE</span>
            <a href="#terms-introduction">Introduction</a>
            <a href="#terms-zento">About Zento</a>
            <a href="#terms-services">Services</a>
            <a href="#terms-vendoros">VendorOS & SchoolOS</a>
            <a href="#terms-payments">Payments</a>
            <a href="#terms-privacy">Privacy</a>
            <a href="#terms-liability">Liability</a>
            <a href="#terms-contact">Contact</a>
          </aside>

          <article className="terms-document">
            <div className="terms-intro">
              <h2>Our Terms of Use</h2>
              <p>
                Please read these Terms carefully before using any Zento
                website, service or digital product.
              </p>
            </div>

            {sections.map((section, index) => (
              <section
                className="terms-section"
                id={
                  index === 0
                    ? "terms-introduction"
                    : index === 1
                    ? "terms-zento"
                    : index === 3
                    ? "terms-services"
                    : index === 4
                    ? "terms-vendoros"
                    : index === 7
                    ? "terms-payments"
                    : index === 9
                    ? "terms-privacy"
                    : index === 12
                    ? "terms-liability"
                    : index === 16
                    ? "terms-contact"
                    : undefined
                }
                key={section.title}
              >
                <h3>{section.title}</h3>
                {section.content}
              </section>
            ))}

            <div className="terms-footer-note">
              <p>
                By using Zento's website, services or products, you
                acknowledge that you have read and understood these Terms.
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Terms;
