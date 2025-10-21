import { Routes, Route } from 'react-router-dom'
import CatalogPage from './pages/CatalogPage'
import CartPage from './pages/CartPage'

function App() {
    return (
        <div>
            <Routes>
                <Route path="/catalog" element={<CatalogPage />} />
                <Route path="/cart" element={<CartPage />} />
            </Routes>
        </div>
    )
}

export default App