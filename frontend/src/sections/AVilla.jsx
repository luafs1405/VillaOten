import { Mountain, BedDouble, CalendarCheck, MessageCircle } from "lucide-react";
import { casa } from "../data/casa";
import TituloSecao from "../components/TituloSecao";
import vista from "../assets/vista.jpg";

const destaques = [
  {
    icone: Mountain,
    titulo: "Natureza",
    texto: "Vista da serra e ar puro para desacelerar.",
  },
  {
    icone: BedDouble,
    titulo: "Conforto",
    texto: `Até ${casa.capacidade.hospedes} hóspedes em ${casa.capacidade.quartos} quartos.`,
  },
  {
    icone: CalendarCheck,
    titulo: "Reserva fácil",
    texto: "Reserve com poucos cliques pelo Airbnb.",
  },
  {
    icone: MessageCircle,
    titulo: "Atendimento",
    texto: "Tire suas dúvidas direto pelo WhatsApp.",
  },
];

function AVilla() {
  const { capacidade, comodidades } = casa;

  return (
    <section id="villa" className="secao">
      <div className="secao-interno">
        <TituloSecao titulo="A villa" subtitulo="Conheça cada detalhe" />

        <div className="sobre-card">
          <img src={vista} alt={`Vista da ${casa.nome}`} />
          <div className="sobre-texto">
            <h3>{casa.nome}</h3>
            <p>{casa.descricao}</p>
            <ul className="capacidade">
              <li><strong>{capacidade.hospedes}</strong> hóspedes</li>
              <li><strong>{capacidade.quartos}</strong> quartos</li>
              <li><strong>{capacidade.camas}</strong> camas</li>
              <li><strong>{capacidade.banheiros}</strong> banheiros</li>
            </ul>
          </div>
        </div>

        <div className="destaques">
          {destaques.map(({ icone: Icone, titulo, texto }) => (
            <div className="destaque" key={titulo}>
              <Icone size={40} strokeWidth={1.25} />
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </div>
          ))}
        </div>

        <h3 className="subtitulo-secao">Comodidades</h3>
        <ul className="lista-chips">
          {comodidades.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default AVilla;