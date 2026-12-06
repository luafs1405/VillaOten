import { casa } from "../data/casa";
import "./Footer.css";

function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-interno">
        <div className="footer-marca">
          <span className="footer-nome">{casa.nome}</span>
          <span className="footer-sub">{casa.subtitulo}</span>
        </div>

        <nav className="footer-coluna">
          <h3>Navegue</h3>
          <a href="#inicio">Início</a>
          <a href="#villa">A villa</a>
          <a href="#galeria">Galeria</a>
          <a href="#localizacao">Como chegar</a>
          <a href="#contato">Contato</a>
        </nav>

        <div className="footer-coluna">
          <h3>Contato</h3>
          <a
            href={`https://wa.me/${casa.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <a href={casa.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={`mailto:${casa.email}`}>E-mail</a>
          <a href={casa.linkAirbnb} target="_blank" rel="noreferrer">
            Reservar no Airbnb
          </a>
        </div>
      </div>

      <p className="footer-direitos">
        © {ano} {casa.nome}. Todos os direitos reservados.
      </p>
    </footer>
  );
}

export default Footer;