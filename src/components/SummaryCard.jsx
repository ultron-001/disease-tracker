export default function SummaryCard({ title, value, trend }){
  return (
    <div className="card">
      <p className="title">{title}</p>
      <p className="value">{value}</p>
      {trend && <p className="trend">{trend}</p>}
    </div>
  )
}
