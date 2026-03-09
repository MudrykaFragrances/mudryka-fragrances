import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import AddToCartButton from './AddToCartButton';
import styles from './product.module.css';
import Link from 'next/link';
import { Product } from '../../data/products';

export async function generateStaticParams() {
    const dbProducts = await prisma.product.findMany({ select: { id: true } });
    return dbProducts.map((product) => ({
        slug: product.id,
    }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const dbProduct = await prisma.product.findUnique({
        where: { id: slug }
    });

    if (!dbProduct) {
        notFound();
    }

    // Parse JSON strings back to objects
    const product: Product = {
        ...dbProduct,
        notes: JSON.parse(dbProduct.notes),
        volume: JSON.parse(dbProduct.volume)
    } as Product;

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.breadcrumb}>
                    <Link href="/shop" className={styles.breadcrumbLink}>Boutique</Link>
                    <span className={styles.breadcrumbSeparator}>/</span>
                    <span className={styles.breadcrumbCurrent}>{product.name}</span>
                </div>

                <div className={styles.productGrid}>
                    {/* Left Side: Product Image/Visual */}
                    <div className={styles.visualColumn}>
                        <div
                            className={styles.imagePlaceholder}
                            style={{ background: product.gradient }}
                        >
                            <div className={styles.bottleSilouhette}>
                                <div className={styles.bottleCap} />
                                <div className={styles.bottleBody}>
                                    <div className={styles.bottleLabel}>
                                        <span className={styles.labelBrand}>MUDRYKA</span>
                                        <span className={styles.labelName}>{product.name}</span>
                                        <span className={styles.labelVolume}>EAU DE PARFUM</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Product Details */}
                    <div className={styles.detailsColumn}>
                        <div className={styles.header}>
                            <p className={styles.subtitle}>{product.subtitle}</p>
                            <h1 className={styles.title}>{product.name}</h1>
                            <p className={styles.price}>{product.price}€</p>
                        </div>

                        <div className="gold-line" style={{ margin: '2rem 0' }} />

                        <div className={styles.description}>
                            <p>{product.description}</p>
                        </div>

                        <div className={styles.notesSection}>
                            <h3 className={styles.notesTitle}>Pyramide Olfactive</h3>
                            <div className={styles.notesGrid}>
                                <div className={styles.noteType}>
                                    <span className={styles.noteTypeLabel}>Tête</span>
                                    <span className={styles.noteValues}>{product.notes.top.join(' • ')}</span>
                                </div>
                                <div className={styles.noteType}>
                                    <span className={styles.noteTypeLabel}>Cœur</span>
                                    <span className={styles.noteValues}>{product.notes.heart.join(' • ')}</span>
                                </div>
                                <div className={styles.noteType}>
                                    <span className={styles.noteTypeLabel}>Fond</span>
                                    <span className={styles.noteValues}>{product.notes.base.join(' • ')}</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.moodSection}>
                            <span className={styles.moodLabel}>Atmosphère:</span>
                            <span className={styles.moodValue}>{product.mood}</span>
                        </div>

                        <div className={styles.actions}>
                            <AddToCartButton product={product} />
                        </div>

                        <div className={styles.shippingNotice}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="1" y="3" width="15" height="13" />
                                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                                <circle cx="5.5" cy="18.5" r="2.5" />
                                <circle cx="18.5" cy="18.5" r="2.5" />
                            </svg>
                            <span>Livraison offerte à partir de 150€ d'achat. Expédition sous 24h.</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
