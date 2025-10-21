import styles from './BrandFilter.module.scss'

interface Brand {
    id: number
    title: string
    code: string
    sort: string
}

interface Props {
    brands: Brand[]
    selectedBrand: number | null
    onSelect: (id: number | null) => void
}

const BrandFilter = ({ brands, selectedBrand, onSelect }: Props) => {
    return (
        <ul className={styles.list}>
            <li
                className={!selectedBrand ? styles.active : ''}
                onClick={() => onSelect(null)}
            >
                Все бренды
            </li>
            {brands.map(brand => (
                <li
                    key={brand.id}
                    className={selectedBrand === brand.id ? styles.active : ''}
                    onClick={() => onSelect(brand.id)}
                >
                    {brand.title}
                </li>
            ))}
        </ul>
    )
}

export default BrandFilter
