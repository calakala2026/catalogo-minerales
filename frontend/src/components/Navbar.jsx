import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav>
      <NavLink to="/" end>Inicio</NavLink>
      <NavLink to="/minerales">Minerales</NavLink>
      <NavLink to="/login">Iniciar sesión</NavLink>
      <NavLink to="/registro">Registrarse</NavLink>
    </nav>
  )
}

export default Navbar
