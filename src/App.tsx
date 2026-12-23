import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import ProductLayout from './components/ProductLayout'
import About from './routes/about'
import Computers from './routes/products/computers'
import Electronics from './routes/products/electronics'
import Books from './routes/products/books'
import Home from './routes/home'
import NotFound from './routes/not-found'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="home" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<ProductLayout />}>
          <Route index element={<Navigate to="computers" replace />} />
          <Route path="computers" element={<Computers />} />
          <Route path="electronics" element={<Electronics />} />
          <Route path="books" element={<Books />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
