import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

// number format: 91 + 10 digit (no space, no +, no 0)
const contacts = [
  { name: "Ranjeet Singh", phone: "9990154546" },
  { name: "Rajesh Kumar", phone: "9911303925" },
];

const message = encodeURIComponent(
  "Hello Green Tech, I want to know more about your services."
);

const css = `
.whatsapp {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 1000;
  font-family: system-ui, sans-serif;
}

.whatsapp-box {
  position: absolute;
  right: 0;
  bottom: 75px;
  width: 270px;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}

.whatsapp-title {
  margin: 0;
  padding: 14px 16px;
  background: #3f8752;
  color: #fff;
  font-size: 16px;
}

.whatsapp-contact {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  color: #222;
  text-decoration: none;
  border-bottom: 1px solid #eee;
}

.whatsapp-contact:hover {
  background: #f1f8f3;
}

.whatsapp-contact svg {
  color: #25d366;
}

.whatsapp-contact small {
  display: block;
  color: #666;
}

.whatsapp-button {
  width: 60px;
  height: 60px;
  border: none;
  border-radius: 50%;
  background: #25d366;
  color: #fff;
  font-size: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
`;

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="whatsapp">
      <style>{css}</style>

      {isOpen && (
        <div className="whatsapp-box">
          <h4 className="whatsapp-title">Chat with us on WhatsApp</h4>

          {contacts.map((person) => (
            <a
              key={person.phone}
              className="whatsapp-contact"
              href={`https://wa.me/91${person.phone}?text=${message}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsOpen(false)}
            >
              <FaWhatsapp size={28} />
              <div>
                <strong>{person.name}</strong>
                <small>{person.phone}</small>
              </div>
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        className="whatsapp-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="WhatsApp chat"
      >
        {isOpen ? "×" : <FaWhatsapp />}
      </button>
    </div>
  );
}