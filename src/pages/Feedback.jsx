
import { useState } from "react";
import "./Feedback.css";

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "General Feedback",
    product: "",
    rating: "5",
    message: "",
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
      `Zento Feedback - ${formData.category}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name || "Not provided"}
Email: ${formData.email || "Not provided"}
Category: ${formData.category}
Product: ${formData.product || "Not specified"}
Rating: ${formData.rating}/5

Feedback:
${formData.message}`
    );

    window.location.href =
      `mailto:YOUR_BUSINESS_EMAIL?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <main className="feedback-page">
      <section className="feedback-hero">
        <div className="feedback-container">
          <span className="feedback-eyebrow">YOUR VOICE MATTERS</span>
          <h1>Help us build <span>better.</span></h1>
          <p>
            Your feedback helps us improve our digital solutions,
            refine our products and create better experiences for
            the businesses and organisations we serve.
          </p>
        </div>
      </section>

      <section className="feedback-main">
        <div className="feedback-container feedback-layout">

          <div className="feedback-info">
            <span className="feedback-eyebrow">WE'RE LISTENING</span>
            <h2>Every improvement starts with a conversation.</h2>
            <p>
              Whether you've used one of our products, worked with
              our team or simply explored our website, we'd like
              to hear from you.
            </p>

            <div className="feedback-points">
              <div className="feedback-point">
                <span>01</span>
                <div>
                  <h3>Share your experience</h3>
                  <p>Tell us what worked well and what didn't.</p>
                </div>
              </div>

              <div className="feedback-point">
                <span>02</span>
                <div>
                  <h3>Suggest improvements</h3>
                  <p>Share ideas that could make our solutions better.</p>
                </div>
              </div>

              <div className="feedback-point">
                <span>03</span>
                <div>
                  <h3>Help us grow</h3>
                  <p>Your input helps shape future improvements.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="feedback-form-card">
            {submitted ? (
              <div className="feedback-success">
                <div className="feedback-success-icon">✓</div>
                <h2>Thank you for your feedback.</h2>
                <p>
                  Your email application should open with your
                  feedback prepared. Please send the email to complete
                  your submission.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                >
                  Send another response
                </button>
              </div>
            ) : (
              <>
                <div className="feedback-form-heading">
                  <h2>Share your feedback</h2>
                  <p>Fields marked with * are required.</p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="feedback-field">
                    <label htmlFor="feedback-name">Your name</label>
                    <input
                      id="feedback-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="feedback-field">
                    <label htmlFor="feedback-email">Email address</label>
                    <input
                      id="feedback-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="feedback-field">
                    <label htmlFor="feedback-category">
                      Feedback category *
                    </label>
                    <select
                      id="feedback-category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option>General Feedback</option>
                      <option>Product Feedback</option>
                      <option>Feature Request</option>
                      <option>Service Experience</option>
                      <option>Website Experience</option>
                    </select>
                  </div>

                  {formData.category === "Product Feedback" && (
                    <div className="feedback-field">
                      <label htmlFor="feedback-product">Select product *</label>
                      <select
                        id="feedback-product"
                        name="product"
                        value={formData.product}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Choose a product</option>
                        <option value="Zento VendorOS">Zento VendorOS</option>
                        <option value="Zento SchoolOS">Zento SchoolOS</option>
                      </select>
                    </div>
                  )}

                  <div className="feedback-field">
                    <label>How would you rate your experience?</label>
                    <div className="feedback-rating">
                      {[1, 2, 3, 4, 5].map((number) => (
                        <button
                          key={number}
                          type="button"
                          className={
                            Number(formData.rating) >= number
                              ? "rating-active"
                              : ""
                          }
                          onClick={() =>
                            setFormData({
                              ...formData,
                              rating: String(number),
                            })
                          }
                          aria-label={`Rate ${number} out of 5`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="feedback-field">
                    <label htmlFor="feedback-message">
                      Your feedback *
                    </label>
                    <textarea
                      id="feedback-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your experience or share your suggestion..."
                      rows="6"
                      required
                    />
                  </div>

                  <button type="submit" className="feedback-submit">
                    Submit Feedback <span>→</span>
                  </button>

                  <p className="feedback-privacy">
                    Your information will be handled in accordance
                    with our <a href="/privacy">Privacy Policy</a>.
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

export default Feedback;
