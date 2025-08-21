import React, { useMemo } from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend } from 'chart.js'
import { format, subDays } from 'date-fns'

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend)

export default function SummaryChart({ habits }){
  const { labels, counts } = useMemo(() => {
    const days = Array.from({length:14}).map((_,i)=>format(subDays(new Date(), 13-i), 'yyyy-MM-dd'))
    const labels = days.map(d => d.slice(5)) // MM-dd
    const counts = days.map(d => habits.reduce((acc,h)=> acc + (h.logs[d]?1:0), 0))
    return { labels, counts }
  }, [habits])

  const data = { labels, datasets: [{ label: 'Completions', data: counts }] }
  const options = {
    responsive: true,
    scales: { y: { beginAtZero: true, ticks: { precision:0 } } },
    plugins: { legend: { display: false } }
  }

  return <Line data={data} options={options} />
}
