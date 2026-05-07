function Poista({ numero, setNumero, poista }) {
  return (
    <div>
      <h2>Poista kilpikonna</h2>

      Numero:
      <input value={numero} onChange={(e) => setNumero(e.target.value)} type="number" />

      <button onClick={poista}>Poista</button>
    </div>
  );
}

export default Poista;