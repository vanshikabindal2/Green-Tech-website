import { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "Where is Green Tech Solution Private Limited located?",
    answer: "We are based in New Delhi.",
  },
  {
    question: "How can I contact your team?",
    answer: "Call us on 09990154546, use the Email button, or visit our Contact page.",
  },
  {
    question: "What are your working hours?",
    answer: "Please call us on 09990154546 to check our current working hours.",
  },
  {
    question: "Do you work outside Delhi NCR?",
    answer: "Share your location with our team and we will confirm whether we can serve it.",
  },
  {
    question: "How can I request a quote?",
    answer: "Call us or send an enquiry with your name, location, area size and requirement.",
  },
  {
    question: "Is a site visit available before ordering?",
    answer: "Please ask our team about a site visit when you send your enquiry.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "Our team will share the payment options along with your quote.",
  },
  {
    question: "Do you provide a GST invoice?",
    answer: "Yes, we are GST registered (GSTIN: 07AAFCG5355E2ZO) and provide GST invoices.",
  },
  {
    question: "How long does it take to get a reply to an enquiry?",
    answer: "For anything urgent, calling us on 09990154546 is the quickest way to reach us.",
  },
  {
    question: "Can I see photos of your completed projects?",
    answer: "Please visit our Gallery page.",
  },
];

function FAQ() {
  // first question stays open when the page loads
  const [openIndex, setOpenIndex] = useState(0);

  const toggleQuestion = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-left">
          <h1>Frequently asked questions</h1>
          <p>Quick answers about contacting us, quotes and billing.</p>

          <div className="faq-help">
            <p>Still have a question? Talk to our team.</p>
            <a href="tel:09990154546">Call 09990154546</a>
          </div>
        </div>

        <div className="faq-list">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div className={isOpen ? "faq-item active" : "faq-item"} key={index}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => toggleQuestion(index)}
                >
                  {item.question}
                  <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                </button>

                {isOpen && <p className="faq-answer">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;