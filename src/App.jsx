import { Link, Route, Routes } from 'react-router-dom'
import AboutUs from './AboutUs.jsx'
import ProductList from './ProductList.jsx'
import CartItem from './CartItem.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <main className="landing-page">
            <div className="landing-overlay">
              <h1>Paradise Nursery</h1>
              <p>Bring life, beauty, and calm into every room.</p>
              <Link className="get-started" to="/plants">Get Started</Link>
              <AboutUs />
            </div>
          </main>
        }
      />
      <Route path="/plants" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  )
}

export default App
