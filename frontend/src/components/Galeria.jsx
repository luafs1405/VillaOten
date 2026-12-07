import { useState, useEffect } from "react";
import { fotos } from "../data/fotos";
import "./Galeria.css";

function Galeria() {
  const [aberta, setAberta] = useState(null);

  useEffect(() => {
    function fecharComEsc(e) {
      if (e.key === "Escape") setAberta(null);
    }
    window.addEventListener("keydown", fecharComEsc);
    return () => window.removeEventListener("keydown", fecharComEsc);
  }, []);

  return (
    <>
      <div className="galeria-grade">
        {fotos.map((foto) => (
          <button
            key={foto.src}
            className="galeria-item"
            onClick={() => setAberta(foto)}
          >
            <img src={foto.src} alt={foto.legenda} loading="lazy" />
          </button>
        ))}
      </div>

      {aberta && (
        <div className="galeria-fundo" onClick={() => setAberta(null)}>
          <figure className="galeria-ampliada">
            <img src={aberta.src} alt={aberta.legenda} />
            <figcaption>{aberta.legenda}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

export default Galeria;