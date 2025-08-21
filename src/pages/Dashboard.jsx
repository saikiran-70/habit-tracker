import React from 'react'
import { useSelector } from 'react-redux'
import { selectHabits } from '../slices/habitsSlice.js'
import SummaryChart from '../ui/SummaryChart.jsx'
import { format } from 'date-fns'

export default function Dashboard(){
  const habits = useSelector(selectHabits)
  const total = habits.length
  const todayKey = format(new Date(), 'yyyy-MM-dd')
  const doneToday = habits.filter(h => h.logs[todayKey]).length

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <h2>Overview</h2>
          <div className="row">
            <div className="col card">
              <div className="badge">Total Habits</div>
              <h1>{total}</h1>
            </div>
            <div className="col card">
              <div className="badge">Completed Today</div>
              <h1>{doneToday}/{total}</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card">
          <h2>Last 14 Days</h2>
          <SummaryChart habits={habits}/>
        </div>
      </div>
    </div>
  )
}
