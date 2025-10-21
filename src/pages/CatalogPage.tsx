import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BrandFilter from '../components/BrandFilter'
import ProductCard from '../components/ProductCard'
import { useCartStore } from '../store/useCartStore'
import styles from './CatalogPage.module.scss'

interface Brand {
    id: number
    title: string
    sort: string
    code: string
}

interface Product {
    id: number
    title: string
    image: string
    brand: number
    regular_price: { currency: string; value: number }
}

const CatalogPage = () => {
    const [brands, setBrands] = useState<Brand[]>([])
    const [products, setProducts] = useState<Product[]>([])
    const [selectedBrand, setSelectedBrand] = useState<number | null>(null)
    const [loading, setLoading] = useState(true)

    const { cartItems } = useCartStore()
    const navigate = useNavigate()

    useEffect(() => {
        async function fetchData() {
            try {
                const [brandsRes, productsRes] = await Promise.all([
                    fetch('/data/brands.json'),
                    fetch('/data/products.json'),
                ])
                const brandsData = await brandsRes.json()
                const productsData = await productsRes.json()

                setBrands(brandsData)
                setProducts(productsData)
            } catch (err) {
                console.error('Ошибка при загрузке JSON:', err)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    const filteredProducts = selectedBrand
        ? products.filter(p => p.brand === selectedBrand)
        : products

    if (loading) {
        return (
            <div className={styles.loadingWrapper}>
                <p>Загрузка...</p>
            </div>
        )
    }

    const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0)

    return (
        <div className={styles.catalogWrapper}>
            <header className={styles.header}>
                <h1 className={styles.logo}>
                    LOGO
                </h1>

                <div
                    className={styles.cart}
                    onClick={() => navigate('/cart')}
                >
                    <img src='/src/assets/logo.png' alt='Корзина' />
                    {totalItems > 0 && (
                        <span className={styles.badge}>{totalItems}</span>
                    )}
                </div>
            </header>

            <div className={styles.divider}></div>

            <div className={styles.catalog}>
                <aside className={styles.sidebar}>
                    <h2 className={styles.sidebarTitle}>Бренды</h2>
                    <BrandFilter
                        brands={brands}
                        selectedBrand={selectedBrand}
                        onSelect={setSelectedBrand}
                    />
                </aside>

                <main className={styles.content}>
                    <div className={styles.grid}>
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    )
}

export default CatalogPage
