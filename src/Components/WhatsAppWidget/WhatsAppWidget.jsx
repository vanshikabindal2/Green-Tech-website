import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

// Yahan dono numbers daalo: 91 + 10 digit, bina space, + ya starting 0 ke
const CONTACTS = [
  { label: "Ranjeet Singh", number: "919990154546", display: "9990154546" },
  { label: "Rajesh Kumar", number: "919911303925", display: "9911303925" },
];

const MESSAGE = "Hello Green Tech, I want to know more about your services.";

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="wa">
      <style>{`
        .wa { position: fixed; right: 24px; bottom: 24px; z-index: 1000; font-family: system-ui, sans-serif; }
        .wa-panel { position: absolute; right: 0; bottom: 76px; width: 280px; max-width: calc(100vw - 48px);
          background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 12px 32px rgba(20,60,35,.22);
          animation: wa-in .2s ease-out; }
        .wa-head { background: #3f8752; color: #fff; padding: 14px 16px; font-weight: 600; }
        .wa-row { display: flex; align-items: center; gap: 12px; padding: 14px 16px; text-decoration: none; color: #16213a; }
        .wa-row + .wa-row { border-top: 1px solid #e6eee8; }
        .wa-row:hover { background: #eef6f0; }
        .wa-row svg { color: #1fa855; flex-shrink: 0; }
        .wa-row strong { display: block; font-size: 15px; }
        .wa-row small { color: #5b6473; font-size: 13px; }
        .wa-btn { width: 60px; height: 60px; border: 0; border-radius: 50%; background: #25d366; color: #fff;
          display: grid; place-items: center; cursor: pointer; font-size: 30px;
          box-shadow: 0 6px 18px rgba(0,0,0,.2); }
        .wa-btn:focus-visible, .wa-row:focus-visible { outline: 3px solid #16213a; outline-offset: -3px; }
        @keyframes wa-in { from { opacity: 0; transform: translateY(8px); } }
        @media (prefers-reduced-motion: reduce) { .wa-panel { animation: none; } }
      `}</style>

      {open && (
        <div className="wa-panel">
          <div className="wa-head">Chat with us on WhatsApp</div>
          {CONTACTS.map((c) => (
            <a
              key={c.label}
              className="wa-row"
              href={`https://wa.me/${c.number}?text=${encodeURIComponent(MESSAGE)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              <FaWhatsapp size={28} />
              <span>
                <strong>{c.label}</strong>
                <small>{c.display}</small>
              </span>
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        className="wa-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Close WhatsApp options" : "Open WhatsApp options"}
      >
        {open ? "×" : <FaWhatsapp size={32} />}
      </button>
    </div>
  );
}