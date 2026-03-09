'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useCart } from './CartProvider';
import Cart from './Cart';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { totalItems, isOpen, setIsOpen } = useCart();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
                <div className={styles.inner}>
                    <button
                        className={styles.menuBtn}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={menuOpen ? styles.lineOpen1 : styles.line}></span>
                        <span className={menuOpen ? styles.lineOpen2 : styles.line}></span>
                        <span className={menuOpen ? styles.lineOpen3 : styles.line}></span>
                    </button>

                    <Link href="/" className={styles.logo}>
                        <span className={styles.logoM}>M</span>
                        <span className={styles.logoText}>UDRYKA</span>
                    </Link>

                    <nav className={styles.links}>
                        <Link href="/" className={styles.link}>Accueil</Link>
                        <Link href="/shop" className={styles.link}>Collection</Link>
                        <Link href="/about" className={styles.link}>Notre Histoire</Link>
                        <Link href="/contact" className={styles.link}>Contact</Link>
                    </nav>

                    <button
                        className={styles.cartBtn}
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Open cart"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 01-8 0" />
                        </svg>
                        {totalItems > 0 && (
                            <span className={styles.badge}>{totalItems}</span>
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
                    <Link href="/" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Accueil</Link>
                    <Link href="/shop" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Collection</Link>
                    <Link href="/about" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Notre Histoire</Link>
                    <Link href="/contact" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Contact</Link>
                </div>
            </nav>
            <Cart />
        </>
    );
}
