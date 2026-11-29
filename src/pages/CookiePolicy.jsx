
import "./CookiePolicy.css";

const sections = [
  {
    id: "what-are-cookies",
    title: "1. What Are Cookies?",
    content: (
      <>
        <p>
          Cookies are small text files that websites may store on your
          device when you visit them. They help websites remember certain
          information about your visit and support different website
          functions.
        </p>
        <p>
          Similar technologies, such as pixels, local storage and tracking
          scripts, may also be used to collect or store information about
          how digital platforms are accessed and used.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-cookies",
    title: "2. How Zento May Use Cookies",
    content: (
      <>
        <p>
          Zento may use cookies and similar technologies on its website
          and digital platforms for purposes such as:
        </p>
        <ul>
          <li>Keeping essential website features functioning.</li>
          <li>Supporting website security and accessibility.</li>
          <li>Remembering certain user preferences.</li>
          <li>Understanding website usage and performance, where applicable.</li>
          <li>Supporting marketing or advertising activities, where applicable.</li>
        </ul>
        <p>
          The actual cookies and technologies used may vary depending on
          the website features, integrations and services enabled at a
          particular time.
        </p>
      </>
    ),
  },
  {
    id: "types-of-cookies",
    title: "3. Types of Cookies",
    content: (
      <>
        <h4>Strictly necessary cookies</h4>
        <p>
          These cookies support essential website functions, such as
          security, network stability and accessibility. Without them,
          certain parts of a website may not work correctly.
        </p>

        <h4>Functional cookies</h4>
        <p>
          These cookies may remember choices and preferences to provide
          a more consistent experience when you revisit a website.
        </p>

        <h4>Analytics and performance cookies</h4>
        <p>
          These cookies may help website operators understand how visitors
          interact with a website, identify technical issues and improve
          performance.
        </p>

        <h4>Advertising and marketing cookies</h4>
        <p>
          These technologies may be used to understand advertising
          interactions or deliver more relevant marketing content.
        </p>

        <p>
          Functional, analytics and marketing technologies will only be
          used where applicable and where the required legal basis and
          consent have been established.
        </p>
      </>
    ),
  },
  {
    id: "third-party-cookies",
    title: "4. Third-Party Cookies",
    content: (
      <>
        <p>
          Some features on Zento's website or digital platforms may rely
          on third-party services. Depending on the services enabled,
          these providers may use their own cookies or similar technologies.
        </p>
        <p>
          Third-party providers operate under their own privacy policies
          and terms. Zento does not control every aspect of their
          independent technologies.
        </p>
        <p>
          Where third-party technologies require consent, they should
          not be activated before the required consent is obtained.
        </p>
      </>
    ),
  },
  {
    id: "managing-cookies",
    title: "5. Managing Your Cookie Preferences",
    content: (
      <>
        <p>
          Where non-essential cookies or tracking technologies are used,
          you should be given a clear choice to accept or reject them
          before they are activated.
        </p>
        <p>
          You may also manage cookies through your browser settings.
          Depending on your browser, you can:
        </p>
        <ul>
          <li>View cookies stored on your device.</li>
          <li>Delete existing cookies.</li>
          <li>Block cookies from particular websites.</li>
          <li>Configure your browser to block certain cookies.</li>
        </ul>
        <p>
          Blocking strictly necessary cookies may affect some website
          features and functionality.
        </p>
        <p>
          Where Zento provides a cookie preference tool, you may use it
          to change or withdraw your consent at any time.
        </p>
      </>
    ),
  },
  {
    id: "consent",
    title: "6. Your Consent",
    content: (
      <>
        <p>
          Where required by applicable data protection law, Zento will
          request your consent before using non-essential cookies or
          similar tracking technologies.
        </p>
        <p>
          Consent should be freely given, informed and specific. You
          should be able to accept or reject non-essential cookies
          without being forced to accept them to access basic website
          functionality.
        </p>
        <p>
          You may withdraw previously provided consent through the
          available cookie preference controls.
        </p>
      </>
    ),
  },
  {
    id: "personal-information",
    title: "7. Cookies and Personal Information",
    content: (
      <>
        <p>
          Some cookies and tracking technologies may collect information
          that relates to an identifiable individual or can be combined
          with other information to identify someone.
        </p>
        <p>
          Where this happens, the relevant information will be handled
          in accordance with applicable data protection requirements.
        </p>
        <p>
          For more information about how Zento handles personal information,
          please read our <a href="/privacy">Privacy Policy</a>.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "8. Changes to This Cookie Policy",
    content: (
      <>
        <p>
          Zento may update this Cookie Policy when our website, digital
          platforms, technologies or legal requirements change.
        </p>
        <p>
          Any updated version will be published on this page with a
          revised effective date. We encourage visitors to review this
          page periodically.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "9. Contact Us",
    content: (
      <>
        <p>
          If you have questions about this Cookie Policy or how cookies
          are used on Zento's digital platforms, please contact us.
        </p>
        <p>
          Email:{" "}
          <a href=" zentoautomation@gmail.com">
           zentoautomation@gmail.com
          </a>
        </p>
        <p>
          You can also visit our <a href="/contact">Contact page</a>.
        </p>
      </>
    ),
  },
];

function CookiePolicy() {
  return (
    <main className="cookie-page">
      <section className="cookie-hero">
        <div className="cookie-container">
          <span className="cookie-eyebrow">LEGAL INFORMATION</span>
          <h1>Cookie Policy</h1>
          <p>
            Learn how cookies and similar technologies may be used
            across Zento's website and digital platforms.
          </p>
          <span className="cookie-updated">
            Effective date: 29 November 2026
          </span>
        </div>
      </section>

      <section className="cookie-content-section">
        <div className="cookie-container cookie-layout">
          <aside className="cookie-sidebar">
            <span>ON THIS PAGE</span>
            {sections.map((section) => (
              <a href={`#${section.id}`} key={section.id}>
                {section.title.replace(/^\d+\.\s*/, "")}
              </a>
            ))}
          </aside>

          <article className="cookie-document">
            <div className="cookie-intro">
              <h2>Understanding Our Use of Cookies</h2>
              <p>
                This policy explains what cookies are, why websites
                use them and how you can manage your preferences.
              </p>
            </div>

            {sections.map((section) => (
              <section
                className="cookie-section"
                id={section.id}
                key={section.id}
              >
                <h3>{section.title}</h3>
                {section.content}
              </section>
            ))}

            <div className="cookie-footer-note">
              <p>
                This Cookie Policy should be read alongside our
                <a href="/privacy"> Privacy Policy</a> and
                <a href="/terms"> Terms & Conditions</a>.
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default CookiePolicy;
