const { sqlKysely } = require('./tietokanta.js');

async function haeKaikki() {
    return await sqlKysely('SELECT * FROM kilpikonna ORDER BY numero');
}

async function haeYksi(numero) {
    const rivit = await sqlKysely('SELECT * FROM kilpikonna WHERE numero = ?', [numero]);
    if (rivit.length === 1) {
        return rivit[0];
    }
    return null;
}

async function lisaa(k) {
    await sqlKysely(
        'INSERT INTO kilpikonna (numero, nimi, painoKg, syntymavuosi, nopeus) VALUES (?, ?, ?, ?, ?)',
        [k.numero, k.nimi, k.painoKg, k.syntymavuosi, k.nopeus]
    );
}

async function paivita(k) {
    const tulos = await sqlKysely(
        'UPDATE kilpikonna SET nimi=?, painoKg=?, syntymavuosi=?, nopeus=? WHERE numero=?',
        [k.nimi, k.painoKg, k.syntymavuosi, k.nopeus, k.numero]
    );
    return tulos.affectedRows === 1;
}

async function poista(numero) {
    const tulos = await sqlKysely('DELETE FROM kilpikonna WHERE numero = ?', [numero]);
    return tulos.affectedRows === 1;
}

module.exports = {
    haeKaikki,
    haeYksi,
    lisaa,
    paivita,
    poista
};