'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useCart } from '../../components/CartProvider';
import styles from './success.module.css';

export default function SuccessPage() {
    const { clearCart } = useCart();

    useEffect(() => {
        clearCart();
    }, [clearCart]);

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.card}>
                    <div className={styles.iconWrapper}>
                        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5">
                            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                            <path d="M22 4L12 14.01l-3-3" />
                        </svg>
                    </div>

                    <h1 className={styles.title}>Commande Confirmée</h1>
                    <p className={styles.subtitle}>Merci pour votre confiance, Maison Mudryka vous remercie.</p>

                    <div className={styles.divider} />

                    <p className={styles.desc}>
                        Votre commande a été enregistrée avec succès. Un e-mail de confirmation vous a été envoyé.
                        Nos artisans préparent votre colis avec le plus grand soin.
                    </p>

                    <div className={styles.orderId}>
                        <span>Numéro de commande</span>
                        <strong>#MDRK-{Math.floor(Math.random() * 90000) + 10000}</strong>
                    </div>

                    <div className={styles.actions}>
                        <Link href="/shop" className="btn-primary">
                            <span>Continuer mes Achats</span>
                        </Link>
                        <Link href="/" className="btn-secondary">
                            <span>Retour à l&apos;Accueil</span>
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
