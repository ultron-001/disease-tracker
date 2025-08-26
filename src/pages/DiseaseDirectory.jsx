import { useEffect, useMemo, useState } from 'react'
import DiseaseModal from '../components/DiseaseModal.jsx'

export default function DiseaseDirectory(){
  const [countries, setCountries] = useState([])
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null)

  useEffect(() => {
    fetch('https://disease.sh/v3/covid-19/countries')
      .then(res => res.json())
      .then(data => setCountries(data))
  }, [])

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    if(!term) return countries
    return countries.filter(c =>
      c.country.toLowerCase().includes(term)
    )
  }, [q, countries])

  const onView = (c) => { setActive(c); setOpen(true) }

  return (
    <div className="card">
      <div className="controls">
        <input type="text" placeholder="Search country…" value={q} onChange={e => setQ(e.target.value)} />
        <span className="badge">{filtered.length} results</span>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Country</th>
              <th>Cases</th>
              <th>Recovered</th>
              <th>Deaths</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.countryInfo._id || c.country}>
                <td>{c.country}</td>
                <td>{c.cases.toLocaleString()}</td>
                <td>{c.recovered.toLocaleString()}</td>
                <td>{c.deaths.toLocaleString()}</td>
                <td><button onClick={() => onView(c)}>View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {active && (
        <DiseaseModal 
          open={open} 
          onClose={() => setOpen(false)} 
          disease={{
            name: active.country,
            type: 'COVID-19',
            symptoms: ['Fever','Cough','Fatigue'],
            prevention: ['Vaccination','Masks','Hand hygiene'],
            regions: [active.country],
          }} 
        />
      )}
    </div>
  )
}
