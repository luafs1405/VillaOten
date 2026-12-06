import { Link } from "react-router-dom";
import { casa } from "../data/casa";

function Header() {
  return (
    <header style={{ padding: "1rem", display: "flex", gap: "1rem" }}>
      <strong>{casa.nome}</strong>
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link to="/">Início</Link>
        <Link to="/a-villa">A villa</Link>
        <Link to="/galeria">Galeria</Link>
        <Link to="/contato">Contato</Link>

      </nav>
    </header>
  );
}

export default Header;