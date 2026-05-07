const express = require('express');
const cors = require('cors');
const varasto = require('./tietovarasto');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('<h1>Henryn kilpikonna API</h1><p>Käytä näitä:<br>/rest/kilpikonnat - kaikki kilpikonnat</p>');
});

app.get('/rest/kilpikonnat', async (req, res) => {
    try {
        const data = await varasto.haeKaikki();
        res.json(data);
    } catch (err) {
        res.status(500).json({ virhe: 'jokin meni pieleen' });
    }
});

app.get('/rest/kilpikonnat/:numero', async (req, res) => {
    try {
        const k = await varasto.haeYksi(req.params.numero);
        if (k) {
            res.json(k);
        } else {
            res.status(404).json({ viesti: 'ei löydy' });
        }
    } catch (err) {
        res.status(500).json({ virhe: 'tietokanta ongelma' });
    }
});

app.post('/rest/kilpikonnat', async (req, res) => {
    try {
        await varasto.lisaa(req.body);
        res.status(201).json({ viesti: 'lisätty' });
    } catch (err) {
        res.status(400).json({ virhe: 'ei onnistunut – ehkä numero jo käytössä?' });
    }
});

app.put('/rest/kilpikonnat', async (req, res) => {
    try {
        const ok = await varasto.paivita(req.body);
        if (ok) {
            res.json({ viesti: 'päivitetty' });
        } else {
            res.status(404).json({ viesti: 'ei löytynyt' });
        }
    } catch (err) {
        res.status(400).json({ virhe: 'päivitys ei onnistunut' });
    }
});

app.delete('/rest/kilpikonnat/:numero', async (req, res) => {
    try {
        const ok = await varasto.poista(req.params.numero);
        if (ok) {
            res.json({ viesti: 'poistettu' });
        } else {
            res.status(404).json({ viesti: 'ei löytynyt' });
        }
    } catch (err) {
        res.status(500).json({ virhe: 'poisto ei onnistunut' });
    }
});

app.listen(4000, () => {
    console.log('Palvelin käynnissä → http://localhost:4000');
    console.log('Testaa selaimella: http://localhost:4000/rest/kilpikonnat');
});