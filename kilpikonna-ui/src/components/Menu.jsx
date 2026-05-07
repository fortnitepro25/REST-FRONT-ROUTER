function Menu({ setToiminto, haeKaikki }) {
  return (
    <div>
      <button onClick={haeKaikki}>Hae kaikki</button>
      <button onClick={() => setToiminto("lisaa")}>Lisää uusi</button>
      <button onClick={() => setToiminto("paivita")}>Päivitä</button>
      <button onClick={() => setToiminto("poista")}>Poista</button>
      <button onClick={() => setToiminto("haeYksi")}>Hae yksi</button>
    </div>
  );
}

export default Menu;