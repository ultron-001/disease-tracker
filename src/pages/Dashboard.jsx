import { useEffect, useState } from 'react'
import SummaryCard from '../components/SummaryCard.jsx'
import ChartComponent from '../components/ChartComponent.jsx'
import DataTable from '../components/DataTable.jsx'

export default function Dashboard(){
  const [globalData, setGlobalData] = useState(null)
  const [historicalData, setHistoricalData] = useState([])
  const [topCountries, setTopCountries] = useState([])

  useEffect(() => {
    // Fetch global stats
    fetch('https://disease.sh/v3/covid-19/all')
      .then(res => res.json())
      .then(data => setGlobalData(data))

    // Fetch time series (last 12 months)
    fetch('https://disease.sh/v3/covid-19/historical/all?lastdays=365')
      .then(res => res.json())
      .then(data => {
        const timeline = data.cases
        const chartData = Object.keys(timeline).map(date => ({
          date,
          cases: timeline[date]
        }))
        setHistoricalData(chartData)
      })

    // Fetch top 5 countries
    fetch('https://disease.sh/v3/covid-19/countries?sort=cases&limit=5')
      .then(res => res.json())
      .then(data => {
        const rows = data.map(c => ({
          region: c.country,
          disease: 'COVID-19',
          cases: c.cases.toLocaleString(),
          trend: `+${c.todayCases.toLocaleString()} today`
        }))
        setTopCountries(rows)
      })
  }, [])

  if(!globalData) return <p>Loading dashboard...</p>

  return (
    <div className="grid" style={{gap:16}}>
      <div className="grid cards">
        <SummaryCard title="Total Cases" value={globalData.cases.toLocaleString()} />
        <SummaryCard title="Recovered" value={globalData.recovered.toLocaleString()} />
        <SummaryCard title="Deaths" value={globalData.deaths.toLocaleString()} />
      </div>

      <ChartComponent data={historicalData} label="cases" />

      <DataTable rows={topCountries} />
    </div>
  )
}
