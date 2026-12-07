import { casa } from "../data/casa";

function Hero() {
  return (
    <section id="inicio" className="hero">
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
  );
}

export default Hero;