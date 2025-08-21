import React, { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addHabit, deleteHabit, selectHabits, updateHabit } from '../slices/habitsSlice.js'
import { Link } from 'react-router-dom'

export default function Habits(){
  const habits = useSelector(selectHabits)
  const dispatch = useDispatch()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('createdAt')
  const [name, setName] = useState('')
  const [color, setColor] = useState('#22d3ee')

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()
    let list = habits.filter(h => h.name.toLowerCase().includes(q))
    list.sort((a,b) => sort === 'name' ? a.name.localeCompare(b.name) : new Date(b.createdAt) - new Date(a.createdAt))
    return list
  }, [habits, query, sort])

  const onAdd = (e) => {
    e.preventDefault()
    if(!name.trim()) return
    dispatch(addHabit({ name, color }))
    setName(''); setColor('#22d3ee')
  }

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <h2>Create Habit</h2>
          <form className="controls" onSubmit={onAdd}>
            <input className="search" placeholder="Habit name (e.g., Drink water)" value={name} onChange={e=>setName(e.target.value)} />
            <input type="color" value={color} onChange={e=>setColor(e.target.value)} title="Pick color" />
            <button className="primary" type="submit">Add</button>
          </form>
        </div>
        <div className="card" style={{marginTop:12}}>
          <div className="controls">
            <input className="search" placeholder="Filter habits..." value={query} onChange={e=>setQuery(e.target.value)} />
            <select value={sort} onChange={e=>setSort(e.target.value)}>
              <option value="createdAt">Sort: Newest</option>
              <option value="name">Sort: Name</option>
            </select>
          </div>
          <hr/>
          <table className="table">
            <thead>
              <tr><th>Name</th><th>Created</th><th></th></tr>
            </thead>
            <tbody>
              {filtered.map(h => (
                <tr key={h.id}>
                  <td>
                    <Link to={`/habit/${h.id}`} style={{display:'inline-flex',alignItems:'center',gap:8}}>
                      <span style={{width:12,height:12,background:h.color,display:'inline-block',borderRadius:3}}/>
                      {h.name}
                    </Link>
                  </td>
                  <td>{new Date(h.createdAt).toLocaleString()}</td>
                  <td style={{textAlign:'right'}}>
                    <button onClick={()=>dispatch(deleteHabit(h.id))} title="Delete">Delete</button>
                  </td>
                </tr>
              ))}
              {filtered.length===0 && (
                <tr><td colSpan={3} style={{color:'#94a3b8'}}>No habits yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
