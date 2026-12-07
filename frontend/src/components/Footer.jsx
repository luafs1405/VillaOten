import { Mail } from "lucide-react";
import { casa } from "../data/casa";
import IconeInstagram from "./IconeInstagram";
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

        <div className="footer-links">
          <a
            className="footer-item"
            href={casa.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram da Villa Oten"
          >
            <IconeInstagram size={22} />
            @villa.oten
          </a>
          <a className="footer-item" href={`mailto:${casa.email}`}>
            <Mail size={20} />
            {casa.email}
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