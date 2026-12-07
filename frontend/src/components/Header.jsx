import { casa } from "../data/casa";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-interno">
        <a href="#inicio" className="marca">
          <span className="marca-nome">{casa.nome}</span>
          <span className="marca-sub">{casa.subtitulo}</span>
        </a>

        <nav>
          <a href="#inicio">Início</a>
          <a href="#villa">A villa</a>
          <a href="#galeria">Galeria</a>
          <a href="#localizacao">Como chegar</a>
          <a href="#reservas">Reservas</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;