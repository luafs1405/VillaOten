import { Link, NavLink } from "react-router-dom";
import { casa } from "../data/casa";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-interno">
        <Link to="/" className="marca">
          <span className="marca-nome">{casa.nome}</span>
          <span className="marca-sub">{casa.subtitulo}</span>
        </Link>

        <nav>
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/a-villa">A villa</NavLink>
          <NavLink to="/galeria">Galeria</NavLink>
          <NavLink to="/contato">Contato</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;