import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'

import Home from './pages/Home'
import Minerales from './pages/Minerales'
import DetalleMineral from './pages/DetalleMineral'
import Login from './pages/Login'
import Registro from './pages/Registro'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/minerales" element={<Minerales />} />
        <Route path="/minerales/:id" element={<DetalleMineral />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
