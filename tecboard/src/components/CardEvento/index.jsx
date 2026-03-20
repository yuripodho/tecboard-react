import "./card-evento.styles.css";

export function CardEvento({ evento }) {
  return (
    <div className="card-evento">
      <img src={evento.capa} alt={evento.titulo}></img>
      <div className="body-evento">
        <p className="tag">{evento.tema.nome}</p>
        <p className="data">{evento.data.toLocaleDateString("pt-BR")}</p>
        <h4 className="titulo">{evento.titulo}</h4>
      </div>
    </div>
  );
}
