import { Outlet } from 'react-router-dom'
import ProductNavigation from '../ProductNavigation'
import './index.css'

function ProductLayout() {
  return (
    <section className="products-section">
      <ProductNavigation />
      <div className="products-content">
        <Outlet />
      </div>
    </section>
  )
}

export default ProductLayout
