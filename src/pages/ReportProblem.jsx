
import { useState } from "react";
import "./ReportProblem.css";

function ReportProblem() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    product: "",
    issueType: "Bug or technical error",
    priority: "Normal",
    page: "",
    description: "",
    steps: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `[Problem Report] ${formData.product} - ${formData.issueType}`
    );

    const body = encodeURIComponent(
      `PROBLEM REPORT

Name: ${formData.name}
Email: ${formData.email}
Product/Service: ${formData.product}
Issue Type: ${formData.issueType}
Priority: ${formData.priority}
Affected Page or Feature: ${formData.page || "Not specified"}

DESCRIPTION:
${formData.description}

STEPS TO REPRODUCE:
${formData.steps || "Not provided"}
`
    );

    window.location.href =
      `mailto:zentoautomation@gmail.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <main className="report-page">
      <section className="report-hero">
        <div className="report-container">
          <span className="report-eyebrow">TECHNICAL SUPPORT</span>
          <h1>Something not working?</h1>
          <p>
            Let us know what went wrong. Provide as much detail as
            possible so our team can understand and investigate the issue.
          </p>
        </div>
      </section>

      <section className="report-main">
        <div className="report-container report-layout">
          <aside className="report-info">
            <div className="report-info-icon">
              <span>!</span>
            </div>

            <h2>Help us identify the problem.</h2>
            <p>
              A detailed report makes it easier for us to understand
              what happened and determine the next steps.
            </p>

            <div className="report-guidelines">
              <h3>Before submitting</h3>

              <div className="report-guideline">
                <span>01</span>
                <p>Describe exactly what happened.</p>
              </div>

              <div className="report-guideline">
                <span>02</span>
                <p>Mention the page or feature affected.</p>
              </div>

              <div className="report-guideline">
                <span>03</span>
                <p>Include the steps that caused the problem.</p>
              </div>

              <div className="report-guideline">
                <span>04</span>
                <p>Never include passwords or payment-card details.</p>
              </div>
            </div>
          </aside>

          <div className="report-form-card">
            {submitted ? (
              <div className="report-success">
                <div className="report-success-icon">✓</div>
                <h2>Report prepared</h2>
                <p>
                  Your email application should open with the problem
                  report prepared. Please send the email to complete
                  your submission.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                >
                  Submit another report
                </button>
              </div>
            ) : (
              <>
                <div className="report-form-heading">
                  <h2>Report an issue</h2>
                  <p>Complete the details below.</p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="report-form-grid">
                    <div className="report-field">
                      <label htmlFor="report-name">Your name *</label>
                      <input
                        id="report-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                      />
                    </div>

                    <div className="report-field">
                      <label htmlFor="report-email">Email address *</label>
                      <input
                        id="report-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="report-field">
                    <label htmlFor="report-product">
                      Product or service affected *
                    </label>
                    <select
                      id="report-product"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select an option</option>
                      <option value="Zento Website">Zento Website</option>
                      <option value="Zento VendorOS">Zento VendorOS</option>
                      <option value="Zento SchoolOS">Zento SchoolOS</option>
                      <option value="Zento Client Project">Client Project</option>
                      <option value="Other Zento Service">Other</option>
                    </select>
                  </div>

                  <div className="report-form-grid">
                    <div className="report-field">
                      <label htmlFor="report-type">Type of issue *</label>
                      <select
                        id="report-type"
                        name="issueType"
                        value={formData.issueType}
                        onChange={handleChange}
                        required
                      >
                        <option>Bug or technical error</option>
                        <option>Page not loading</option>
                        <option>Login or account issue</option>
                        <option>Payment issue</option>
                        <option>Missing or incorrect information</option>
                        <option>Feature not working</option>
                        <option>Other technical issue</option>
                      </select>
                    </div>

                    <div className="report-field">
                      <label htmlFor="report-priority">Issue priority</label>
                      <select
                        id="report-priority"
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                      >
                        <option>Low</option>
                        <option>Normal</option>
                        <option>High</option>
                        <option>Critical</option>
                      </select>
                    </div>
                  </div>

                  <div className="report-field">
                    <label htmlFor="report-page">
                      Affected page or feature
                    </label>
                    <input
                      id="report-page"
                      type="text"
                      name="page"
                      value={formData.page}
                      onChange={handleChange}
                      placeholder="e.g. Dashboard, login page, checkout"
                    />
                  </div>

                  <div className="report-field">
                    <label htmlFor="report-description">
                      Describe the problem *
                    </label>
                    <textarea
                      id="report-description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="What happened? What did you expect to happen?"
                      rows="5"
                      required
                    />
                  </div>

                  <div className="report-field">
                    <label htmlFor="report-steps">
                      Steps to reproduce the issue
                    </label>
                    <textarea
                      id="report-steps"
                      name="steps"
                      value={formData.steps}
                      onChange={handleChange}
                      placeholder="1. Open the page...&#10;2. Click on...&#10;3. The issue occurs..."
                      rows="4"
                    />
                  </div>

                  <button type="submit" className="report-submit">
                    Submit Problem Report <span>→</span>
                  </button>

                  <p className="report-privacy">
                    Please do not submit passwords, access codes or
                    sensitive financial information. See our{" "}
                    <a href="/privacy">Privacy Policy</a>.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ReportProblem;
