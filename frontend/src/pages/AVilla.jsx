import { casa } from "../data/casa";

function AVilla() {
  const { descricao, capacidade, comodidades } = casa;

  return (
    <main style={{ padding: "1rem" }}>
      <h1>A villa</h1>
      <p>{descricao}</p>

      <h2>Capacidade</h2>
      <ul>
        <li>{capacidade.hospedes} hóspedes</li>
        <li>{capacidade.quartos} quartos</li>
        <li>{capacidade.camas} camas</li>
        <li>{capacidade.banheiros} banheiros</li>
      </ul>

      <h2>Comodidades</h2>
      <ul>
        {comodidades.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  );
}

export default AVilla;