import { Outlet } from 'react-router-dom'
import TopNavigation from '../TopNavigation'
import './index.css'

function MainLayout() {
  return (
    <>
      <header className="site-header">
        <TopNavigation />
      </header>
      <main className="page-content">
        <Outlet />
      </main>
    </>
  )
}

export default MainLayout
