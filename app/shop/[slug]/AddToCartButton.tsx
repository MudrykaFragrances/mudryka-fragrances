'use client';

import { useState } from 'react';
import { useCart } from '../../components/CartProvider';
import { Product } from '../../data/products';
import styles from './product.module.css';

export default function AddToCartButton({ product }: { product: Product }) {
    const { addToCart } = useCart();
    const [selectedVolume, setSelectedVolume] = useState(product.volume[0]);
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            volume: selectedVolume
        });

        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <div className={styles.addToCartSection}>
            <div className={styles.volumeSelector}>
                <label className={styles.volumeLabel}>Contenance</label>
                <div className={styles.volumeOptions}>
                    {product.volume.map((vol) => (
                        <button
                            key={vol}
                            className={`${styles.volumeBtn} ${selectedVolume === vol ? styles.volumeActive : ''}`}
                            onClick={() => setSelectedVolume(vol)}
                        >
                            {vol}
                        </button>
                    ))}
                </div>
            </div>

            <button
                className={`btn-primary ${styles.addToCartBtn} ${isAdded ? styles.added : ''}`}
                onClick={handleAddToCart}
            >
                {isAdded ? 'Ajouté au panier' : 'Ajouter au panier'}
            </button>
        </div>
    );
}
