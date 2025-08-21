import { createSlice, nanoid } from '@reduxjs/toolkit'
import { startOfMonth, endOfMonth, eachDayOfInterval, format } from 'date-fns'

const STORAGE_KEY = 'habit-tracker:v1'

const load = () => {
  try{
    const raw = localStorage.getItem(STORAGE_KEY)
    if(!raw) return {habits: []}
    return JSON.parse(raw)
  }catch(e){
    console.warn('Failed to load storage', e)
    return {habits: []}
  }
}

const save = (state) => {
  try{
    localStorage.setItem(STORAGE_KEY, JSON.stringify({habits: state.habits}))
  }catch(e){ /* ignore */ }
}

const initialState = load()

const slice = createSlice({
  name: 'habits',
  initialState,
  reducers: {
    addHabit: {
      prepare: (data) => ({ payload: { id: nanoid(), name: data.name.trim(), color: data.color || '#22d3ee', createdAt: new Date().toISOString(), logs: {} } }),
      reducer: (state, action) => {
        state.habits.push(action.payload)
        save(state)
      }
    },
    updateHabit: (state, action) => {
      const { id, changes } = action.payload
      const h = state.habits.find(x => x.id === id)
      if(h){
        Object.assign(h, changes)
        save(state)
      }
    },
    deleteHabit: (state, action) => {
      state.habits = state.habits.filter(h => h.id !== action.payload)
      save(state)
    },
    toggleLog: (state, action) => {
      const { id, date } = action.payload // date: 'yyyy-MM-dd'
      const h = state.habits.find(x => x.id === id)
      if(h){
        if(h.logs[date]) delete h.logs[date]; else h.logs[date] = true
        save(state)
      }
    },
    clearAll: (state) => {
      state.habits = []
      save(state)
    }
  }
})

export const { addHabit, updateHabit, deleteHabit, toggleLog, clearAll } = slice.actions
export default slice.reducer

export const selectHabits = (state) => state.habits.habits

export const monthDays = (date = new Date()) => {
  const start = startOfMonth(date)
  const end = endOfMonth(date)
  return eachDayOfInterval({ start, end }).map(d => ({
    date: d,
    key: format(d, 'yyyy-MM-dd'),
    dow: format(d, 'EEE'),
    day: format(d, 'd')
  }))
}
