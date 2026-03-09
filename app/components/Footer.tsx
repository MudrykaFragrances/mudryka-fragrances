import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.top}>
                <div className={styles.container}>
                    <div className={styles.brand}>
                        <div className={styles.logo}>
                            <span className={styles.logoM}>M</span>
                            <span className={styles.logoText}>UDRYKA</span>
                        </div>
                        <p className={styles.tagline}>
                            L&apos;art du parfum de luxe.<br />
                            Ingrédients rares, émotions éternelles.
                        </p>
                        <div className={styles.socials}>
                            <a href="#" className={styles.social} aria-label="Instagram">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                                </svg>
                            </a>
                            <a href="#" className={styles.social} aria-label="Twitter">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                                </svg>
                            </a>
                            <a href="#" className={styles.social} aria-label="Pinterest">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.03-2.83.19-.77 1.26-5.33 1.26-5.33s-.32-.64-.32-1.6c0-1.5.87-2.62 1.94-2.62.92 0 1.36.69 1.36 1.52 0 .92-.59 2.31-.89 3.59-.25 1.07.54 1.94 1.59 1.94 1.9 0 3.18-2.43 3.18-5.3 0-2.19-1.48-3.72-3.59-3.72-2.45 0-3.88 1.84-3.88 3.74 0 .74.28 1.53.64 1.96.07.09.08.16.06.25-.07.27-.21.87-.24 1-.04.16-.13.19-.29.11-1.08-.5-1.76-2.1-1.76-3.38 0-2.75 2-5.28 5.77-5.28 3.03 0 5.39 2.16 5.39 5.04 0 3.01-1.9 5.43-4.53 5.43-1.34 0-2.53-.71-2.95-1.54l-.8 2.98c-.29 1.11-1.07 2.5-1.6 3.35.82.26 1.68.4 2.57.4 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className={styles.links}>
                        <div className={styles.col}>
                            <h4 className={styles.colTitle}>Collection</h4>
                            <Link href="/shop" className={styles.colLink}>Tous les Parfums</Link>
                            <Link href="/shop?cat=oriental" className={styles.colLink}>Oriental</Link>
                            <Link href="/shop?cat=floral" className={styles.colLink}>Floral</Link>
                            <Link href="/shop?cat=woody" className={styles.colLink}>Boisé</Link>
                            <Link href="/shop?cat=fresh" className={styles.colLink}>Frais</Link>
                        </div>
                        <div className={styles.col}>
                            <h4 className={styles.colTitle}>Maison</h4>
                            <Link href="/about" className={styles.colLink}>Notre Histoire</Link>
                            <Link href="/about#artisanat" className={styles.colLink}>Notre Savoir-faire</Link>
                            <Link href="/about#ingredients" className={styles.colLink}>Nos Ingrédients</Link>
                            <Link href="/contact" className={styles.colLink}>Contact</Link>
                        </div>
                        <div className={styles.col}>
                            <h4 className={styles.colTitle}>Service</h4>
                            <Link href="#" className={styles.colLink}>Livraison</Link>
                            <Link href="#" className={styles.colLink}>Retours</Link>
                            <Link href="#" className={styles.colLink}>FAQ</Link>
                            <Link href="#" className={styles.colLink}>Confidentialité</Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.bottom}>
                <div className={styles.container}>
                    <p className={styles.copy}>© 2024 Mudryka Fragrances. Tous droits réservés.</p>
                    <p className={styles.made}>Fait avec passion à Paris.</p>
                </div>
            </div>
        </footer>
    );
}
