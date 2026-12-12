import { FaWhatsapp } from "react-icons/fa";

const phone = "919990154546";
const message = "Hello, I want to know more.";

// icon ki styling
const iconStyle = {
  position: "fixed",
  bottom: 20,
  right: 20,
  width: 60,
  height: 60,
  borderRadius: "50%",
  background: "#25d366",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  zIndex: 9999,
};

function WhatsAppWidget() {
  const link = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;

  return (
    <a href={link} target="_blank" rel="noopener noreferrer" style={iconStyle} aria-label="WhatsApp">
      <FaWhatsapp size={32} />
    </a>
  );
}

export default WhatsAppWidget;