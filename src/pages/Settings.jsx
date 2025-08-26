import { useState } from 'react'

export default function Settings(){
  const [notify, setNotify] = useState(true)
  const [theme, setTheme] = useState('system')

  return (
    <div className="card" style={{display:'grid', gap:12}}>
      <h3 className="section-title">Settings</h3>

      <div className="controls">
        <label htmlFor="theme">Theme</label>
        <select id="theme" value={theme} onChange={e => setTheme(e.target.value)}>
          <option value="system">System</option>
          <option value="dark">Dark</option>
          <option value="light">Light</option>
        </select>
        <span className="badge">MVP placeholder</span>
      </div>

      <div className="controls">
        <label htmlFor="notify">Email notifications</label>
        <input id="notify" type="checkbox" checked={notify} onChange={e => setNotify(e.target.checked)} />
      </div>

      <div>
        <button onClick={() => alert('Saved (MVP)!')}>Save</button>
      </div>
    </div>
  )
}
