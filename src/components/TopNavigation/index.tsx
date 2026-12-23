import { NavLink } from 'react-router-dom'
import './index.css'
import home from '../../assets/home.svg'

function TopNavigation() {
  return (
    <nav className="top-navigation" aria-label="Navegação principal">
      <div className="top-navigation__links">
        <NavLink to="/home">
          <p>Início</p>
        </NavLink>
        <NavLink
          to="/products"
        >
          <p>Produtos</p>
        </NavLink>
        <NavLink to="/about">
          <p>Sobre nós</p>
        </NavLink>
      </div>
      <NavLink
        to="/home"
        className="home-link"
        aria-label="Ir para o início"
        title="Início"
      >
        <img className="home-icon" src={home} alt="home" />
      </NavLink>
    </nav>
  )
}

export default TopNavigation
