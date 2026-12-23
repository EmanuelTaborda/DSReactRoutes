import { NavLink } from 'react-router-dom'
import './index.css'

function ProductNavigation() {
  return (
    <nav className="product-navigation" aria-label="Categorias de produtos">
      <NavLink to="/products/computers" className="product-navigation__link">
        Computadores
      </NavLink>
      <NavLink to="/products/electronics" className="product-navigation__link">
        Eletrônicos
      </NavLink>
      <NavLink to="/products/books" className="product-navigation__link">
        Livros
      </NavLink>
    </nav>
  )
}

export default ProductNavigation
