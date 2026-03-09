'use client';

import Link from 'next/link';
import { useCart } from './CartProvider';
import styles from './Cart.module.css';

export default function Cart() {
    const { items, removeFromCart, totalPrice, totalItems, isOpen, setIsOpen } = useCart();

    return (
        <>
            {isOpen && (
                <div className={styles.overlay} onClick={() => setIsOpen(false)} />
            )}
            <div className={`${styles.cart} ${isOpen ? styles.open : ''}`}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Votre Sélection</h2>
                    <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className={styles.items}>
                    {items.length === 0 ? (
                        <div className={styles.empty}>
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 01-8 0" />
                            </svg>
                            <p>Votre panier est vide</p>
                            <span>Découvrez notre collection</span>
                        </div>
                    ) : (
                        items.map(item => (
                            <div key={`${item.id}-${item.volume}`} className={styles.item}>
                                <div className={styles.itemInfo}>
                                    <p className={styles.itemName}>{item.name}</p>
                                    <p className={styles.itemVolume}>{item.volume} × {item.quantity}</p>
                                </div>
                                <div className={styles.itemRight}>
                                    <span className={styles.itemPrice}>{item.price * item.quantity}€</span>
                                    <button
                                        className={styles.removeBtn}
                                        onClick={() => removeFromCart(item.id, item.volume)}
                                    >
                                        ×
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className={styles.footer}>
                        <div className={styles.total}>
                            <span>Total</span>
                            <span className={styles.totalPrice}>{totalPrice}€</span>
                        </div>
                        <Link
                            href="/checkout"
                            className={styles.checkoutBtn}
                            onClick={() => setIsOpen(false)}
                        >
                            <span>Passer Commande</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
