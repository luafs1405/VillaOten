function TituloSecao({ titulo, subtitulo }) {
  return (
    <div className="titulo-secao">
      <h2>{titulo}</h2>
      <span>{subtitulo}</span>
      <div className="titulo-secao-linha" />
    </div>
  );
}

export default TituloSecao;