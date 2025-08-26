export default function DiseaseModal({ open, onClose, disease }){
  if(!open) return null
  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="header">
          <h3>{disease.name}</h3>
          <button className="ghost" onClick={onClose}>Close</button>
        </div>
        <div style={{display:'grid', gap:12}}>
          <p><strong>Type:</strong> {disease.type}</p>
          <p><strong>Symptoms:</strong> {disease.symptoms.join(', ')}</p>
          <p><strong>Prevention:</strong> {disease.prevention.join(', ')}</p>
          <p><strong>Regions:</strong> {disease.regions.join(', ')}</p>
        </div>
      </div>
    </div>
  )
}
