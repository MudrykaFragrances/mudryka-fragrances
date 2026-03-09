'use client';

import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import styles from './shop.module.css';
import { Product } from '../data/products';

export default function ShopPage() {
    const [dbProducts, setDbProducts] = useState<Product[]>([]);
    const [selectedCategory, setSelectedCategory] = useState('Tous');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('default');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const res = await fetch('/api/products');
                const data = await res.json();
                setDbProducts(data);
            } catch (error) {
                console.error('Failed to fetch products:', error);
            } finally {
                setIsLoading(false);
            }
        }
        fetchProducts();
    }, []);

    const categories = ['Tous', 'Oriental', 'Floral', 'Amber', 'Woody', 'Fresh'];

    let filteredProducts = dbProducts.filter(p => {
        const matchesCategory = selectedCategory === 'Tous' || p.category === selectedCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <div className={styles.heroBg} />
                <div className={styles.heroContent}>
                    <p className="section-subtitle">Notre Collection</p>
                    <h1 className="section-title">La Maison Mudryka</h1>
                    <div className="gold-line" style={{ margin: '1.5rem auto' }} />
                    <p className={styles.heroDesc}>
                        Des fragrances uniques pour des âmes singulières.
                        Explorez notre univers olfactif.
                    </p>
                </div>
            </section>

            <section className={styles.shopSection}>
                <div className="container">
                    <div className={styles.toolbar}>
                        <div className={styles.searchWrapper}>
                            <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Rechercher un parfum..."
                                className={styles.searchInput}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className={styles.sortWrapper}>
                            <label className={styles.sortLabel}>Trier par</label>
                            <select
                                className={styles.sortSelect}
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="default">Par défaut</option>
                                <option value="price-asc">Prix croissant</option>
                                <option value="price-desc">Prix décroissant</option>
                                <option value="name">Nom (A-Z)</option>
                            </select>
                        </div>
                    </div>

                    <div className={styles.filters}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`${styles.filterBtn} ${selectedCategory === cat ? styles.filterActive : ''}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className={styles.grid}>
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className={styles.noResults}>
                            <h3>Aucun parfum trouvé</h3>
                            <p>Essayez de changer vos filtres ou votre recherche.</p>
                            <button
                                onClick={() => {
                                    setSelectedCategory('Tous');
                                    setSearchQuery('');
                                    setSortBy('default');
                                }}
                                className="btn-secondary"
                            >
                                Reinitialiser
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
