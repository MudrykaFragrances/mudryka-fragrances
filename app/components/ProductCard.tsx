'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from './CartProvider';
import { Product } from '../data/products';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }: { product: Product }) {
    const { addToCart } = useCart();
    const [isHovered, setIsHovered] = useState(false);
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigating to the product page when clicking the button
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            volume: product.volume[0]
        });

        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <Link href={`/shop/${product.id}`} className={styles.cardLink}>
            <div
                className={styles.card}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Visual Area */}
                <div className={styles.visualArea} style={{ background: product.gradient }}>
                    {product.featured && <span className={styles.badge}>Signature</span>}

                    {/* Bottle Silhouette */}
                    <div className={`${styles.bottleSilouhette} ${isHovered ? styles.hovered : ''}`}>
                        <div className={styles.bottleCap} />
                        <div className={styles.bottleBody}>
                            <div className={styles.bottleLabel}>
                                <span className={styles.labelBrand}>MUDRYKA</span>
                                <span className={styles.labelName}>{product.name}</span>
                                <span className={styles.labelVolume}>EAU DE PARFUM</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Add overlay */}
                    <div className={`${styles.quickAdd} ${isHovered ? styles.showQuickAdd : ''}`}>
                        <button
                            className={`${styles.addBtn} ${isAdded ? styles.added : ''}`}
                            onClick={handleAddToCart}
                        >
                            {isAdded ? 'Ajouté' : 'Ajouter au panier'}
                        </button>
                    </div>
                </div>

                {/* Details Area */}
                <div className={styles.detailsArea}>
                    <p className={styles.category}>{product.category}</p>
                    <h3 className={styles.name}>{product.name}</h3>
                    <p className={styles.subtitle}>{product.subtitle}</p>
                    <p className={styles.price}>{product.price}€</p>
                </div>
            </div>
        </Link>
    );
}
