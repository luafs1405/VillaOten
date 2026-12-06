import { casa } from "../data/casa";
import TituloSecao from "../components/TituloSecao";

function Localizacao() {
  return (
    <section id="localizacao" className="secao">
      <div className="secao-interno">
        <TituloSecao titulo="Como chegar" subtitulo={casa.endereco} />
        <div className="secao-conteudo">
          <p className="intro">Use o Waze para traçar a rota até a villa.</p>
          <a
            className="link-botao"
            href={casa.linkWaze}
            target="_blank"
            rel="noreferrer"
          >
            Abrir rota no Waze
          </a>
          {/* O mapa entra aqui mais tarde */}
        </div>
      </div>
    </section>
  );
}

export default Localizacao;