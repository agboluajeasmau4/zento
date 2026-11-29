
import { useState } from "react";
import "./FAQ.css";

const faqCategories = [
  {
    title: "About Zento",
    description: "Get to know what we do and how we work.",
    questions: [
      {
        question: "What is Zento?",
        answer:
          "Zento is a business automation and digital solutions brand. We create digital systems that help businesses and organisations improve their operations, manage activities and use technology more effectively.",
      },
      {
        question: "What services does Zento offer?",
        answer:
          "Our services include website design and development, business automation, e-commerce solutions, software development and customised digital systems. The exact scope depends on your business needs and project requirements.",
      },
      {
        question: "Does Zento only build websites?",
        answer:
          "No. Website development is one part of what we do. Our broader focus is building digital solutions and automated systems that help businesses manage processes and grow more efficiently.",
      },
      {
        question: "Who can work with Zento?",
        answer:
          "We work with businesses, vendors, entrepreneurs, schools and organisations looking for practical digital solutions.",
      },
    ],
  },
  {
    title: "Services and Projects",
    description: "Understand how to work with our team.",
    questions: [
      {
        question: "How do I get started with a Zento service?",
        answer:
          "Visit our Contact page and tell us about your business, the challenge you want to solve and the service you need. We can then discuss the project requirements and possible next steps.",
      },
      {
        question: "How much do Zento's services cost?",
        answer:
          "Pricing depends on the type of solution, project complexity, required features and scope of work. Contact us for a discussion and project-specific quotation.",
      },
      {
        question: "How long does a project take?",
        answer:
          "Project timelines depend on the requirements, complexity and agreed deliverables. We discuss the expected timeline with each client before starting work.",
      },
      {
        question: "Can Zento build a customised system for my business?",
        answer:
          "Yes. We can discuss customised digital systems and automation solutions based on your business processes and requirements.",
      },
    ],
  },
  {
    title: "Zento VendorOS",
    description: "Questions about our vendor and business management solution.",
    questions: [
      {
        question: "What is Zento VendorOS?",
        answer:
          "VendorOS is a business management platform designed to help vendors organise and monitor important business activities, including sales, orders, inventory, expenses and reports.",
      },
      {
        question: "What can I do with VendorOS?",
        answer:
          "VendorOS includes tools for recording sales, managing orders, tracking payments, monitoring inventory, recording expenses and viewing business reports. Available features may depend on your subscription plan.",
      },
      {
        question: "Is VendorOS suitable for small businesses?",
        answer:
          "VendorOS is designed with vendors and businesses in mind. Whether it is suitable for your operations depends on your business model and the features you require.",
      },
      {
        question: "Does VendorOS generate receipts?",
        answer:
          "VendorOS includes receipt-related functionality. Available receipt features may depend on the applicable plan.",
      },
      {
        question: "How can I get access to VendorOS?",
        answer:
          "Visit the VendorOS page on our website to learn more and follow the available access or onboarding instructions.",
      },
      {
        question: "Does VendorOS guarantee increased sales or profit?",
        answer:
          "No software can guarantee business results. VendorOS provides tools to organise and monitor business activities, but your results depend on your operations, decisions and other business factors.",
      },
    ],
  },
  {
    title: "Zento SchoolOS",
    description: "Information about our education management project.",
    questions: [
      {
        question: "What is Zento SchoolOS?",
        answer:
          "SchoolOS is an education management solution being developed to support school administration and related activities.",
      },
      {
        question: "Is SchoolOS available for schools yet?",
        answer:
          "SchoolOS is currently in development. It is not yet presented as a completed, fully released product. We will communicate availability when it is ready.",
      },
      {
        question: "What is SchoolOS being developed to support?",
        answer:
          "The planned solution includes areas such as student registration, classes, subjects, staff management, newsletters and result management. Features may change as development progresses.",
      },
    ],
  },
  {
    title: "Payments and Support",
    description: "Find out about payments, assistance and technical issues.",
    questions: [
      {
        question: "How do I make payment for a Zento service?",
        answer:
          "Payment arrangements and applicable charges will be communicated during the project or product onboarding process. Please follow the payment instructions provided for your specific service.",
      },
      {
        question: "Can I request changes after a project is completed?",
        answer:
          "You can contact us with your requested changes. Whether they are included in the original agreement or require additional work will depend on the project scope and agreed terms.",
      },
      {
        question: "What should I do if I encounter a technical problem?",
        answer:
          "Visit our Report a Problem page and provide details about the affected product, feature and issue. Avoid including passwords, access codes or sensitive payment information.",
      },
      {
        question: "How can I share feedback or suggest a feature?",
        answer:
          "Use our Feedback page to share your experience, suggest improvements or request features for our digital solutions.",
      },
      {
        question: "How can I contact Zento?",
        answer:
          "Visit our Contact page to send an enquiry about our services, products or business solutions.",
      },
    ],
  },
];

function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState(null);

  const categories = ["All", ...faqCategories.map((category) => category.title)];

  const filteredCategories = faqCategories
    .filter(
      (category) =>
        activeCategory === "All" || category.title === activeCategory
    )
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (item) =>
          item.question.toLowerCase().includes(search.toLowerCase()) ||
          item.answer.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((category) => category.questions.length > 0);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setOpenQuestion(null);
  };

  const handleSearch = (value) => {
    setSearch(value);
    setOpenQuestion(null);
  };

  return (
    <main className="faq-page">
      <section className="faq-hero">
        <div className="faq-container">
          <span className="faq-eyebrow">HELP CENTRE</span>
          <h1>Questions? We've got <span>answers.</span></h1>
          <p>
            Find answers to common questions about Zento, our digital
            solutions, products and services.
          </p>

          <div className="faq-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search for a question..."
              aria-label="Search frequently asked questions"
            />
          </div>
        </div>
      </section>

      <section className="faq-content">
        <div className="faq-container">
          <div className="faq-category-list">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category ? "faq-category active" : "faq-category"
                }
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="faq-results">
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => (
                <section
                  className="faq-group"
                  key={category.title}
                >
                  <div className="faq-group-heading">
                    <span className="faq-eyebrow">EXPLORE</span>
                    <h2>{category.title}</h2>
                    <p>{category.description}</p>
                  </div>

                  <div className="faq-questions">
                    {category.questions.map((item) => {
                      const questionId = `${category.title}-${item.question}`;
                      const isOpen = openQuestion === questionId;

                      return (
                        <div
                          className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
                          key={questionId}
                        >
                          <button
                            type="button"
                            className="faq-question"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setOpenQuestion(isOpen ? null : questionId)
                            }
                          >
                            <span>{item.question}</span>
                            <span className="faq-toggle" aria-hidden="true">
                              {isOpen ? "−" : "+"}
                            </span>
                          </button>

                          {isOpen && (
                            <div className="faq-answer">
                              <p>{item.answer}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))
            ) : (
              <div className="faq-empty">
                <h2>No matching questions found.</h2>
                <p>
                  Try a different search or choose another category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="faq-contact">
        <div className="faq-container">
          <div className="faq-contact-card">
            <span className="faq-eyebrow">STILL NEED HELP?</span>
            <h2>Didn't find what you were looking for?</h2>
            <p>
              Every business is different. Tell us what you need
              help with and we'll point you in the right direction.
            </p>
            <a href="/contact" className="faq-contact-button">
              Contact Zento <span>→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default FAQ;
