import Galeria from "../components/Galeria";
import TituloSecao from "../components/TituloSecao";

function GaleriaSecao() {
  return (
    <section id="galeria" className="secao escura">
      <div className="secao-interno">
        <TituloSecao titulo="Galeria de fotos" subtitulo="Confira!" />
        <div className="secao-conteudo">
          <Galeria />
        </div>
      </div>
    </section>
  );
}

export default GaleriaSecao;