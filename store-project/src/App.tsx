import { Routes, Route, Link } from "react-router-dom"
import './App.css'
import Catalog from "./components/Catalog.tsx";
import ProductInfo from "./components/ProductInfo.tsx";
import Cart from "./components/Cart.tsx";



function App() {


  return (
      <div className="min-h-screen bg-white text-black">
          <header className="border-b border-black py-4 px-4">
              <div className="max-w-5xl mx-auto flex justify-between items-center">
                  <Link to="/" className="font-bold text-xl">
                      STORE
                  </Link>

                  <Link to="/cart" className="text-sm border border-black px-3 py-1 hover:bg-black hover:text-white transition">
                      Cart
                  </Link>
              </div>
          </header>

          <main>
              <Routes>
                  <Route path="/" element={ <Catalog /> } />
                  <Route path="/product/:id" element={<ProductInfo />} />
                  <Route path="/cart" element={<Cart />} />
              </Routes>
          </main>
      </div>
  )
}

export default App
