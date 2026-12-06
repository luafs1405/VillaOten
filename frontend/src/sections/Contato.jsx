import { casa } from "../data/casa";
import TituloSecao from "../components/TituloSecao";

function Contato() {
  const mensagem = `Olá! Gostaria de saber mais sobre a ${casa.nome}.`;
  const linkWhats = `https://wa.me/${casa.whatsapp}?text=${encodeURIComponent(mensagem)}`;

  return (
    <section id="contato" className="secao escura">
      <div className="secao-interno">
        <TituloSecao
          titulo="Contato"
          subtitulo="Dúvidas ou reservas? Fale com a gente"
        />

        <ul className="contato-lista">
          <li>
            <span className="contato-rotulo">WhatsApp</span>
            <a href={linkWhats} target="_blank" rel="noreferrer">
              Chamar no WhatsApp
            </a>
          </li>
          <li>
            <span className="contato-rotulo">Instagram</span>
            <a href={casa.instagram} target="_blank" rel="noreferrer">
              @villa.oten
            </a>
          </li>
          <li>
            <span className="contato-rotulo">E-mail</span>
            <a href={`mailto:${casa.email}`}>{casa.email}</a>
          </li>
          <li>
            <span className="contato-rotulo">Reservas</span>
            <a href={casa.linkAirbnb} target="_blank" rel="noreferrer">
              Reservar no Airbnb
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Contato;