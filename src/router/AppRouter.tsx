import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CatalogPage from "../pages/CatalogPage.tsx";
import CartPage from "../pages/CartPage.tsx";


export default function AppRouter() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<CatalogPage />} />
                <Route path="/cart" element={<CartPage />} />
            </Routes>
        </Router>
    );
}