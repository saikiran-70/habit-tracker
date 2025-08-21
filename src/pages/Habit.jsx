import React, { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { monthDays, selectHabits, toggleLog, updateHabit, deleteHabit } from '../slices/habitsSlice.js'
import { useParams, useNavigate } from 'react-router-dom'
import { format, isToday } from 'date-fns'

export default function Habit(){
  const { id } = useParams()
  const habits = useSelector(selectHabits)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const habit = habits.find(h => h.id === id)

  const [month, setMonth] = useState(format(new Date(), 'yyyy-MM'))
  const days = useMemo(() => {
    const [y,m] = month.split('-').map(Number)
    return monthDays(new Date(y, m-1, 1))
  }, [month])

  if(!habit){
    return <div className="card"><h2>Habit not found</h2></div>
  }

  const onToggle = (key) => {
    // prevent marking future dates
    if (new Date(key) > new Date()) return
    dispatch(toggleLog({ id, date: key }))
  }

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <h2 style={{display:'flex',alignItems:'center',gap:8}}>
              <span style={{width:14,height:14,background:habit.color,display:'inline-block',borderRadius:3}}/>
              {habit.name}
            </h2>
            <div className="controls">
              <input type="month" value={month} onChange={e=>setMonth(e.target.value)} />
              <button onClick={()=>navigate(-1)}>Back</button>
              <button onClick={()=>dispatch(deleteHabit(id)) || navigate('/habits')}>Delete</button>
            </div>
          </div>
          <hr/>
          <div className="grid">
            {days.map(d => {
              const key = d.key
              const done = !!habit.logs[key]
              const future = new Date(key) > new Date()
              return (
                <button
                  key={key}
                  className={`cell ${done ? 'done':''} ${isToday(d.date) ? 'today':''}`}
                  onClick={()=>onToggle(key)}
                  disabled={future}
                  title={key}
                >
                  {d.day}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
