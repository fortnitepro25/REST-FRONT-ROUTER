const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'tarmo',
    password: 'WHS8pH1m',
    database: 'kilpikonnatietokanta'
});

async function sqlKysely(sql, arvot = []) {
    try {
        const [rivit] = await pool.execute(sql, arvot);
        return rivit;
    } catch (virhe) {
        console.log("tietokantavirhe:", virhe);
        throw virhe;
    }
}

module.exports = { sqlKysely };