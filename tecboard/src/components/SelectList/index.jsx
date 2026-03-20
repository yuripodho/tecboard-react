import "./select-list.styles.css";

export function SelectList({ itens, ...rest }) {
  return (
    <select {...rest} className="select-list-form" defaultValue="">
      <option value="" disabled>
        Selecione
      </option>
      {itens.map(function (item) {
        return (
          <option key={item.id} value={item.id}>
            {item.nome}
          </option>
        );
      })}
    </select>
  );
}
