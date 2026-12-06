import { CalendarCheck, MessageCircle, ArrowRight } from "lucide-react";
import { casa } from "../data/casa";
import TituloSecao from "../components/TituloSecao";

function Reservas() {
  const mensagem = `Olá! Gostaria de saber mais sobre a ${casa.nome}.`;
  const linkWhats = `https://wa.me/${casa.whatsapp}?text=${encodeURIComponent(mensagem)}`;

  const opcoes = [
    {
      icone: CalendarCheck,
      titulo: "Pelo Airbnb",
      texto: "Escolha as datas e confirme a sua reserva direto na plataforma.",
      link: casa.linkAirbnb,
      rotulo: "Ir para o Airbnb",
    },
    {
      icone: MessageCircle,
      titulo: "Pelo WhatsApp",
      texto: "Tire suas dúvidas e combine os detalhes da estadia com a gente.",
      link: linkWhats,
      rotulo: "Chamar no WhatsApp",
    },
  ];

  return (
    <section id="reservas" className="secao escura">
      <div className="secao-interno">
        <TituloSecao
          titulo="Reservas"
          subtitulo="Escolha como prefere reservar"
        />

        <div className="reservas-grade">
          {opcoes.map(({ icone: Icone, titulo, texto, link, rotulo }) => (
            <div className="reserva-item" key={titulo}>
              <Icone size={32} strokeWidth={1.25} />
              <h3>{titulo}</h3>
              <p>{texto}</p>
              <a
                className="reserva-link"
                href={link}
                target="_blank"
                rel="noreferrer"
              >
                {rotulo}
                <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reservas;