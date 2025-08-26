import { useState } from 'react'
// import { diseases } from '../data/mockData.js'

export default function ReportCase(){
  const [form, setForm] = useState({
    diseaseId: diseases[0].id,
    region: '',
    cases: '',
    date: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }))

  const onSubmit = (e) => {
    e.preventDefault()
    // MVP: just log. In Phase 2, POST to backend.
    console.log('Submitted case:', form)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2500)
    setForm({ diseaseId: diseases[0].id, region: '', cases: '', date: '' })
  }

  return (
    <div className="card">
      <h3 className="section-title">Report new case(s)</h3>
      <form onSubmit={onSubmit} style={{display:'grid', gap:12}}>
        <div className="controls">
          <label htmlFor="diseaseId">Disease</label>
          <select id="diseaseId" value={form.diseaseId} onChange={e => update('diseaseId', e.target.value)}>
            {diseases.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>

        <div className="controls">
          <label htmlFor="region">Region</label>
          <input id="region" type="text" placeholder="e.g., Lagos, Nigeria" value={form.region} onChange={e => update('region', e.target.value)} required />
        </div>

        <div className="controls">
          <label htmlFor="cases">Cases</label>
          <input id="cases" type="number" min="0" value={form.cases} onChange={e => update('cases', e.target.value)} required />
        </div>

        <div className="controls">
          <label htmlFor="date">Date</label>
          <input id="date" type="date" value={form.date} onChange={e => update('date', e.target.value)} required />
        </div>

        <div style={{display:'flex', gap:10}}>
          <button type="submit">Submit</button>
          <button type="button" className="ghost" onClick={() => setForm({ diseaseId: diseases[0].id, region:'', cases:'', date:'' })}>Reset</button>
        </div>

        {submitted && <p className="badge" role="status">Submitted! (check console)</p>}
      </form>
    </div>
  )
}
