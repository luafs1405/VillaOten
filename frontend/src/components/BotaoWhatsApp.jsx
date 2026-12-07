import { MessageCircle } from "lucide-react";
import { casa } from "../data/casa";
import "./BotaoWhatsApp.css";

function BotaoWhatsApp() {
  const mensagem = `Olá! Gostaria de saber mais sobre a ${casa.nome}.`;
  const link = `https://wa.me/${casa.whatsapp}?text=${encodeURIComponent(mensagem)}`;

  return (
    <a
      className="botao-whatsapp"
      href={link}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar pelo WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}

export default BotaoWhatsApp;