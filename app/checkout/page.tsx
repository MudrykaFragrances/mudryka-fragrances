'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../components/CartProvider';
import styles from './checkout.module.css';
import Link from 'next/link';

export default function CheckoutPage() {
    const { items, totalPrice } = useCart();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        zipCode: '',
        city: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    paymentMethod,
                    items,
                    totalPrice: totalPrice + (totalPrice >= 150 ? 0 : 15),
                }),
            });

            if (response.ok) {
                router.push('/checkout/success');
            } else {
                alert('Erreur lors de la commande. Veuillez réessayer.');
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Une erreur est survenue.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (items.length === 0) {
        return (
            <main className={styles.main}>
                <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
                    <h1 className="section-title">Votre panier est vide</h1>
                    <p style={{ margin: '2rem 0', opacity: 0.7 }}>
                        Ajoutez des fragrances à votre sélection avant de passer commande.
                    </p>
                    <Link href="/shop" className="btn-primary">
                        Explorer la Collection
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.breadcrumb}>
                    <Link href="/shop" style={{ opacity: 0.6, fontSize: '0.9rem' }}>Retour à la boutique</Link>
                </div>

                <h1 className="section-title" style={{ marginTop: '1rem' }}>Finaliser la Commande</h1>
                <div className="gold-line" style={{ margin: '1.5rem 0' }} />

                <form className={styles.grid} onSubmit={handleSubmit}>
                    {/* Left Column: Form */}
                    <div className={styles.left}>
                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Informations de Livraison</h2>
                            <div className={styles.formGrid}>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Prénom</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        required
                                        className={styles.input}
                                        placeholder="Jean"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Nom</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        required
                                        className={styles.input}
                                        placeholder="Dupont"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                                    <label className={styles.label}>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        className={styles.input}
                                        placeholder="jean.dupont@example.com"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                                    <label className={styles.label}>Adresse</label>
                                    <input
                                        type="text"
                                        name="address"
                                        required
                                        className={styles.input}
                                        placeholder="15 Rue de la Paix"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Code Postal</label>
                                    <input
                                        type="text"
                                        name="zipCode"
                                        required
                                        className={styles.input}
                                        placeholder="75001"
                                        value={formData.zipCode}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Ville</label>
                                    <input
                                        type="text"
                                        name="city"
                                        required
                                        className={styles.input}
                                        placeholder="Paris"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Paiement Sécurisé</h2>
                            <div
                                className={`${styles.paymentOption} ${paymentMethod === 'card' ? styles.paymentActive : ''}`}
                                onClick={() => setPaymentMethod('card')}
                            >
                                <div className={styles.radio}><div className={styles.radioInner} /></div>
                                <div>
                                    <p style={{ fontWeight: 500 }}>Carte Bancaire</p>
                                    <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>Visa, Mastercard, American Express</p>
                                </div>
                            </div>
                            <div
                                className={`${styles.paymentOption} ${paymentMethod === 'paypal' ? styles.paymentActive : ''}`}
                                onClick={() => setPaymentMethod('paypal')}
                            >
                                <div className={styles.radio}><div className={styles.radioInner} /></div>
                                <div>
                                    <p style={{ fontWeight: 500 }}>PayPal</p>
                                    <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>Paiement rapide et sécurisé</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Summary */}
                    <div className={styles.summary}>
                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Votre Résumé</h2>
                            <div className={styles.checkoutItems}>
                                {items.map(item => (
                                    <div key={`${item.id}-${item.volume}`} className={styles.summaryItem}>
                                        <div className={styles.itemInfo}>
                                            <span className={styles.itemName}>{item.name}</span>
                                            <span className={styles.itemMeta}>{item.volume} × {item.quantity}</span>
                                        </div>
                                        <span className={styles.itemPrice}>{item.price * item.quantity}€</span>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.divider} />

                            <div className={styles.summaryItem}>
                                <span>Sous-total</span>
                                <span>{totalPrice}€</span>
                            </div>
                            <div className={styles.summaryItem}>
                                <span>Livraison</span>
                                <span>{totalPrice >= 150 ? 'Offerte' : '15€'}</span>
                            </div>

                            <div className={styles.divider} />

                            <div className={styles.totalRow}>
                                <span>Total</span>
                                <span>{totalPrice + (totalPrice >= 150 ? 0 : 15)}€</span>
                            </div>

                            <button type="submit" className="btn-primary" disabled={isSubmitting} style={{ width: '100%', marginTop: '2rem' }}>
                                <span>{isSubmitting ? 'Traitement en cours...' : 'Confirmer la Commande'}</span>
                                {!isSubmitting && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                )}
                            </button>

                            <p style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: '1rem', opacity: 0.5 }}>
                                Paiement 100% sécurisé via SSL
                            </p>
                        </div>
                    </div>
                </form>
            </div>
        </main>
    );
}
