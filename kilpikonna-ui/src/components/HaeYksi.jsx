function HaeYksi({
  numero,
  setNumero,
  haeYksi,
  nimi,
  paino,
  vuosi,
  nopeus,
}) {
  return (
    <div>
      <h2>Hae yhdellä numerolla</h2>

      Numero:
      <input value={numero} onChange={(e) => setNumero(e.target.value)} type="number" />

      <button onClick={haeYksi}>Hae</button>

      {nimi && (
        <p>
          Nimi: {nimi}
          <br />
          Paino: {paino} kg
          <br />
          Vuosi: {vuosi}
          <br />
          Nopeus: {nopeus}
        </p>
      )}
    </div>
  );
}

export default HaeYksi;