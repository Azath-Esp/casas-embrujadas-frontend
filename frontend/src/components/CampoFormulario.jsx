export default function CampoFormulario({ etiqueta, nombre, id = nombre, tipo = 'text', valor, onChange, error }) {
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">{etiqueta}</label>
      <input
        id={id}
        name={nombre}
        type={tipo}
        value={valor}
        onChange={onChange}
        className={`form-control ${error ? 'is-invalid' : ''}`}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}
