export default function DataTable({ rows }){
  return (
    <div className="card">
      <p className="section-title">Top affected regions</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Region</th>
              <th>Disease</th>
              <th>Cases</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={idx}>
                <td>{r.region}</td>
                <td><span className="badge">{r.disease}</span></td>
                <td>{r.cases}</td>
                <td>{r.trend}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
