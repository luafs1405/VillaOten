import { casa } from "../data/casa";
import TituloSecao from "../components/TituloSecao";

function Localizacao() {
  const { latitude, longitude } = casa;

  const linkMapa = `https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`;
  const linkGoogle = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

  return (
    <section id="localizacao" className="secao">
      <div className="secao-interno">
        <TituloSecao titulo="Como chegar" subtitulo={casa.endereco} />

        <div className="mapa-grade">
          <div className="mapa-info">
            <p>
              Abra a rota direto no seu aplicativo de navegação e chegue sem
              se perder.
            </p>
            <div className="mapa-botoes">
              <a
                className="link-botao"
                href={casa.linkWaze}
                target="_blank"
                rel="noreferrer"
              >
                Abrir no Waze
              </a>
              <a
                className="link-botao"
                href={linkGoogle}
                target="_blank"
                rel="noreferrer"
              >
                Abrir no Google Maps
              </a>
            </div>
          </div>

          <div className="mapa-moldura">
            <iframe
              title={`Mapa da ${casa.nome}`}
              src={linkMapa}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Localizacao;