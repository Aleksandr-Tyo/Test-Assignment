import styles from './ProductCard.module.scss'
import { useCartStore } from '../store/useCartStore'

interface Product {
    id: number
    title: string
    image: string
    regular_price: { currency: string; value: number }
    brand: number
}

const ProductCard = ({ product }: { product: Product }) => {
    const addToCart = useCartStore(state => state.addToCart)

    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <img src={product.image} alt={product.title} />
            </div>
            <div className={styles.info}>
                <h3>{product.title}</h3>
                <p className={styles.price}>
                    {product.regular_price.value} {product.regular_price.currency}
                </p>
                <button
                    className={styles.button}
                    onClick={() =>
                        addToCart({
                            id: product.id,
                            title: product.title,
                            image: product.image,
                            price: product.regular_price.value,
                            brand: product.brand,
                        })
                    }
                >
                    Добавить в корзину
                </button>
            </div>
        </div>
    )
}

export default ProductCard
