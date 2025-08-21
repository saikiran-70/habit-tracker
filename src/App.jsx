import React from 'react'
import { Routes, Route, Link, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Habits from './pages/Habits.jsx'
import Habit from './pages/Habit.jsx'

export default function App(){
  return (
    <div className="container">
      <nav className="nav card">
        <div className="brand">🌱 Habit Tracker</div>
        <div className="navlinks">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/habits">Habits</NavLink>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/habits" element={<Habits/>} />
        <Route path="/habit/:id" element={<Habit/>} />
      </Routes>
      <div className="footer">Built with React + Redux Toolkit · LocalStorage persistence</div>
    </div>
  )
}
