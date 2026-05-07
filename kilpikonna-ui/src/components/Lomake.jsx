function Lomake({
  otsikko,
  numero,
  setNumero,
  nimi,
  setNimi,
  paino,
  setPaino,
  vuosi,
  setVuosi,
  nopeus,
  setNopeus,
  onSubmit,
  nappiTeksti,
}) {
  return (
    <div>
      <h2>{otsikko}</h2>

      Numero:
      <input value={numero} onChange={(e) => setNumero(e.target.value)} type="number" />
      <br />

      Nimi:
      <input value={nimi} onChange={(e) => setNimi(e.target.value)} />
      <br />

      Paino kg:
      <input value={paino} onChange={(e) => setPaino(e.target.value)} type="number" />
      <br />

      Syntymävuosi:
      <input value={vuosi} onChange={(e) => setVuosi(e.target.value)} type="number" />
      <br />

      Nopeus:
      <input value={nopeus} onChange={(e) => setNopeus(e.target.value)} />
      <br />

      <button onClick={onSubmit}>{nappiTeksti}</button>
    </div>
  );
}

export default Lomake;