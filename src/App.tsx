import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { Home } from './pages/Home'
import { Log } from './pages/Log'

import './App.css'

export function App() {

  return (
  <Router>
    <Routes>
      <Route path='/' element={<Home></Home>}/>
      <Route path='/logs'element={<Log></Log>}/>
    </Routes>
  </Router>
  )
}
