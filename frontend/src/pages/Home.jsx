import { casa } from "../data/casa";
import "./Home.css";

function Home() {
  return (
    <main>
      <section className="hero">
        <video
          className="hero-video"
          src="/videos/capa.mp4"
          poster="/capa.png"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="hero-conteudo">
          <span className="rotulo">{casa.subtitulo}</span>
          <h1>{casa.nome}</h1>
          <p>{casa.slogan}</p>
          <a
            className="hero-botao"
            href={casa.linkAirbnb}
            target="_blank"
            rel="noreferrer"
          >
            Reservar no Airbnb
          </a>
        </div>
      </section>
    </main>
  );
}

export default Home;