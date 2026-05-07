import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'http://localhost:4000/rest/kilpikonnat'

function App() {
  return (
    <div className="app">
      <header>
        <h1>🐢 Henryn Kilpikonnat</h1>
        <nav>
          <Link to="/">Lista</Link>
          <Link to="/lisaa">Lisää uusi</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<KilpikonnaLista />} />
        <Route path="/lisaa" element={<LisaaKilpikonna />} />
        <Route path="/muokkaa/:numero" element={<MuokkaaKilpikonna />} />
        <Route path="/tarkastele/:numero" element={<TarkasteleKilpikonna />} />
      </Routes>
    </div>
  )
}

function KilpikonnaLista() {
  const [kilpikonnat, setKilpikonnat] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetch(API_URL)
      .then(r => r.json())
      .then(setKilpikonnat)
  }, [])

  const poista = async (numero) => {
    if (!window.confirm('Haluatko varmasti poistaa tämän kilpikonnan?')) return
    await fetch(`${API_URL}/${numero}`, { method: 'DELETE' })
    setKilpikonnat(k => k.filter(k => k.numero !== numero))
  }

  return (
    <div className="lista">
      <h2>Kaikki kilpikonnat</h2>
      <table>
        <thead>
          <tr>
            <th>Nro</th>
            <th>Nimi</th>
            <th>Paino (kg)</th>
            <th>Syntymävuosi</th>
            <th>Nopeus</th>
            <th>Toiminnot</th>
          </tr>
        </thead>
        <tbody>
          {kilpikonnat.map(k => (
            <tr key={k.numero}>
              <td>{k.numero}</td>
              <td>{k.nimi}</td>
              <td>{k.painoKg}</td>
              <td>{k.syntymavuosi}</td>
              <td>{k.nopeus}</td>
              <td>
                <button onClick={() => navigate(`/tarkastele/${k.numero}`)}>👁️</button>
                <button onClick={() => navigate(`/muokkaa/${k.numero}`)}>✏️</button>
                <button onClick={() => poista(k.numero)} className="poista">🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function LisaaKilpikonna() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    numero: '', nimi: '', painoKg: '', syntymavuosi: '', nopeus: 'medium'
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    navigate('/')
  }

  return (
    <div className="lomake">
      <h2>Lisää uusi kilpikonna</h2>
      <form onSubmit={handleSubmit}>
        <input type="number" placeholder="Numero" required
          onChange={e => setForm({...form, numero: +e.target.value})} />
        <input type="text" placeholder="Nimi" required
          onChange={e => setForm({...form, nimi: e.target.value})} />
        <input type="number" placeholder="Paino (kg)" required
          onChange={e => setForm({...form, painoKg: +e.target.value})} />
        <input type="number" placeholder="Syntymävuosi" required
          onChange={e => setForm({...form, syntymavuosi: +e.target.value})} />
        <select onChange={e => setForm({...form, nopeus: e.target.value})}>
          <option value="slow">Hidas</option>
          <option value="medium">Keskinopea</option>
          <option value="fast">Nopea</option>
        </select>
        <button type="submit">Lisää kilpikonna</button>
      </form>
    </div>
  )
}

function MuokkaaKilpikonna() {
  const { numero } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(null)

  useEffect(() => {
    fetch(`${API_URL}/${numero}`)
      .then(r => r.json())
      .then(setForm)
  }, [numero])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await fetch(API_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    navigate('/')
  }

  if (!form) return <p>Ladataan...</p>

  return (
    <div className="lomake">
      <h2>Muokkaa kilpikonnaa #{numero}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" value={form.nimi} required
          onChange={e => setForm({...form, nimi: e.target.value})} />
        <input type="number" value={form.painoKg} required
          onChange={e => setForm({...form, painoKg: +e.target.value})} />
        <input type="number" value={form.syntymavuosi} required
          onChange={e => setForm({...form, syntymavuosi: +e.target.value})} />
        <select value={form.nopeus}
          onChange={e => setForm({...form, nopeus: e.target.value})}>
          <option value="slow">Hidas</option>
          <option value="medium">Keskinopea</option>
          <option value="fast">Nopea</option>
        </select>
        <button type="submit">Tallenna muutokset</button>
      </form>
    </div>
  )
}

import { useParams } from 'react-router-dom'

function TarkasteleKilpikonna() {
  const { numero } = useParams()
  const [k, setK] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetch(`${API_URL}/${numero}`)
      .then(r => r.json())
      .then(setK)
  }, [numero])

  if (!k) return <p>Ladataan...</p>

  return (
    <div className="tarkastele">
      <h2>{k.nimi} (#{k.numero})</h2>
      <p><strong>Paino:</strong> {k.painoKg} kg</p>
      <p><strong>Syntymävuosi:</strong> {k.syntymavuosi}</p>
      <p><strong>Nopeus:</strong> {k.nopeus}</p>
      <button onClick={() => navigate(`/muokkaa/${k.numero}`)}>Muokkaa</button>
      <button onClick={() => navigate('/')}>Takaisin listaan</button>
    </div>
  )
}

export default App