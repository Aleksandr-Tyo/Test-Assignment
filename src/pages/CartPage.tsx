import { useState } from 'react'
import { useCartStore } from '../store/useCartStore'
import { useNavigate } from 'react-router-dom'
import styles from './CartPage.module.scss'

interface CartItemType {
    id: number
    title: string
    brand: number
    image: string
    price: number
    quantity: number
}

const CartItemRow = ({ item }: { item: CartItemType }) => {
    const { updateQuantity, removeFromCart } = useCartStore()
    const [tempQuantity, setTempQuantity] = useState(item.quantity.toString())

    const handleChange = (value: string) => {
        setTempQuantity(value)
        const num = Number(value)
        if (num > 0) {
            updateQuantity(item.id, num)
        }
    }

    const handleBlur = () => {
        const num = Number(tempQuantity)
        if (!num || num <= 0) {
            updateQuantity(item.id, 1)
            setTempQuantity('1')
        }
    }

    return (
        <div className={styles.item}>
            <div className={styles.imageWrapper}>
                <img src={item.image} alt={item.title} />
            </div>

            <div className={styles.info}>
                <p className={styles.brand}>Brand: {item.brand}</p>
                <p className={styles.name}>{item.title}</p>
            </div>

            <div className={styles.unitPrice}>{item.price.toFixed(2)} USD</div>

            <div className={styles.quantity}>
                <input
                    type="number"
                    min={1}
                    value={tempQuantity}
                    onChange={e => handleChange(e.target.value)}
                    onBlur={handleBlur}
                />
            </div>

            <div className={styles.totalPrice}>
                {(item.price * item.quantity).toFixed(2)} USD
            </div>

            <button
                className={`${styles.checkout} ${styles.danger}`}
                onClick={() => removeFromCart(item.id)}
            >
                Удалить
            </button>
        </div>
    )
}

const CartPage = () => {
    const { cartItems, clearCart } = useCartStore()
    const navigate = useNavigate()

    const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0)

    if (cartItems.length === 0) {
        return (
            <div className={styles.cartPage}>
                <div className={styles.header}>
                    <h1>LOGO</h1>
                    <div className={styles.divider}></div>
                </div>

                <div className={styles.empty}>
                    <div className={styles.emptyContent}>
                        <p>Ваша корзина пуста</p>
                        <button
                            className={styles.catalogBtn}
                            onClick={() => navigate('/catalog')}
                        >
                            Перейти к каталогу
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className={styles.cartPage}>
            <div className={styles.header}>
                <h1>LOGO</h1>
                <div className={styles.divider}></div>
            </div>

            <div className={styles.items}>
                {cartItems.map(item => (
                    <CartItemRow key={item.id} item={item} />
                ))}
            </div>

            <div className={styles.summary}>
                <button
                    className={styles.catalogBtn}
                    onClick={() => navigate('/catalog')}
                >
                    Перейти к каталогу
                </button>

                <div className={styles.rightButtons}>
                    <p>Итого: {total.toFixed(2)} USD</p>
                    <button className={styles.checkout}>Оформить заказ</button>
                    <button
                        className={`${styles.checkout} ${styles.danger}`}
                        onClick={clearCart}
                    >
                        Очистить корзину
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CartPage
