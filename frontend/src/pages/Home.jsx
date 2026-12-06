import { casa } from "../data/casa";

function Home() {
  return (
    <main style={{ padding: "1rem" }}>
      <h1>Bem-vindo à {casa.nome}</h1>
      <p>{casa.slogan}</p>
      <a href={casa.linkAirbnb} target="_blank" rel="noreferrer">
        Reservar no Airbnb
      </a>
    </main>
  );
}

export default Home;