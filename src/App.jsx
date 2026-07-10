import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import RegisterPatient from './assets/components/RegisterPatient'
import SearchPatient from './assets/components/SearchPatient'
import DischargePatient from './assets/components/DischargePatient'
import ViewAllPatient from './assets/components/ViewAllPatient'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<RegisterPatient/>}/>
        <Route path='/di' element={<DischargePatient/>}/>
        <Route path='/se' element={<SearchPatient/>}/>
        <Route path='/vi' element={<ViewAllPatient/>}/>
      </Routes>
      
      
      </BrowserRouter>
    </>
  )
}

export default App
