'use client';

import { useState, useEffect } from 'react';
import styles from './admin.module.css';

interface OrderItem {
    id: string;
    name: string;
    volume: string;
    quantity: number;
    price: number;
}

interface Order {
    id: string;
    createdAt: string;
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    city: string;
    total: number;
    status: string;
    items: OrderItem[];
}

interface Message {
    id: string;
    createdAt: string;
    name: string;
    email: string;
    subject: string;
    message: string;
}

import { Product } from '../data/products';

export default function AdminPage() {
    const [data, setData] = useState<{ orders: Order[], messages: Message[], products: Product[] } | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'orders' | 'messages' | 'products'>('orders');
    const [isEditing, setIsEditing] = useState(false);
    const [currentProduct, setCurrentProduct] = useState<Partial<Product> | null>(null);

    useEffect(() => {
        fetch('/api/admin')
            .then(res => res.json())
            .then(d => {
                setData(d);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className={styles.main}><div className="container">Charchement...</div></div>;
    if (!data) return <div className={styles.main}><div className="container">Erreur lors de la récupération des données.</div></div>;

    const deleteProduct = async (id: string) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return;
        try {
            const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setData(prev => prev ? { ...prev, products: prev.products.filter(p => p.id !== id) } : null);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentProduct) return;

        const method = isEditing ? 'PATCH' : 'POST';
        const url = isEditing ? `/api/products/${currentProduct.id}` : '/api/products';

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(currentProduct),
            });

            if (res.ok) {
                const savedProduct = await res.json();
                // We need to re-parse the notes/volume if it's a POST/PATCH return of raw DB model
                const parsedProduct = {
                    ...savedProduct,
                    notes: typeof savedProduct.notes === 'string' ? JSON.parse(savedProduct.notes) : savedProduct.notes,
                    volume: typeof savedProduct.volume === 'string' ? JSON.parse(savedProduct.volume) : savedProduct.volume,
                };

                setData(prev => {
                    if (!prev) return prev;
                    if (isEditing) {
                        return { ...prev, products: prev.products.map(p => p.id === parsedProduct.id ? parsedProduct : p) };
                    } else {
                        return { ...prev, products: [...prev.products, parsedProduct] };
                    }
                });
                setIsEditing(false);
                setCurrentProduct(null);
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <main className={styles.main}>
            <div className="container">
                <h1 className={styles.title}>Dashboard Admin</h1>

                <div className={styles.tabs}>
                    <button
                        className={`${styles.tab} ${activeTab === 'orders' ? styles.tabActive : ''}`}
                        onClick={() => setActiveTab('orders')}
                    >
                        Commandes ({data.orders.length})
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'products' ? styles.tabActive : ''}`}
                        onClick={() => setActiveTab('products')}
                    >
                        Produits ({data.products.length})
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'messages' ? styles.tabActive : ''}`}
                        onClick={() => setActiveTab('messages')}
                    >
                        Messages ({data.messages.length})
                    </button>
                </div>

                {activeTab === 'orders' ? (
                    <div className={styles.tableContainer}>
                        {data.orders.length === 0 ? (
                            <div className={styles.empty}>Aucune commande pour le moment.</div>
                        ) : (
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Client</th>
                                        <th>Articles</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.orders.map(order => (
                                        <tr key={order.id}>
                                            <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <strong>{order.firstName} {order.lastName}</strong><br />
                                                <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>{order.email}</span>
                                            </td>
                                            <td>
                                                <div className={styles.itemsList}>
                                                    {order.items.map(item => (
                                                        <div key={item.id}>{item.name} ({item.volume}) x{item.quantity}</div>
                                                    ))}
                                                </div>
                                            </td>
                                            <td>{order.total}€</td>
                                            <td>
                                                <select
                                                    value={order.status}
                                                    onChange={async (e) => {
                                                        const newStatus = e.target.value;
                                                        try {
                                                            const res = await fetch(`/api/orders/${order.id}`, {
                                                                method: 'PATCH',
                                                                headers: { 'Content-Type': 'application/json' },
                                                                body: JSON.stringify({ status: newStatus })
                                                            });
                                                            if (res.ok) {
                                                                setData(prev => {
                                                                    if (!prev) return prev;
                                                                    return {
                                                                        ...prev,
                                                                        orders: prev.orders.map(o => o.id === order.id ? { ...o, status: newStatus } : o)
                                                                    };
                                                                });
                                                            } else {
                                                                console.error("Failed to update status");
                                                            }
                                                        } catch (err) {
                                                            console.error(err);
                                                        }
                                                    }}
                                                    className={`${styles.status} ${styles[`status${order.status}`]}`}
                                                >
                                                    <option value="PENDING">PENDING</option>
                                                    <option value="PROCESSING">PROCESSING</option>
                                                    <option value="SHIPPED">SHIPPED</option>
                                                    <option value="DELIVERED">DELIVERED</option>
                                                    <option value="CANCELLED">CANCELLED</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                ) : activeTab === 'products' ? (
                    <div className={styles.tableContainer}>
                        <div className={styles.headerActions}>
                            <h2>Gérer les Parfums</h2>
                            <button
                                className={styles.addBtn}
                                onClick={() => {
                                    setIsEditing(false);
                                    setCurrentProduct({
                                        id: '',
                                        name: '',
                                        subtitle: '',
                                        price: 0,
                                        category: 'Oriental',
                                        description: '',
                                        notes: { top: [], heart: [], base: [] },
                                        volume: ['50ml', '100ml'],
                                        mood: '',
                                        gradient: 'linear-gradient(135deg, #1a0a00, #3d1f08)',
                                    });
                                }}
                            >
                                Ajouter un Produit
                            </button>
                        </div>
                        {data.products.length === 0 ? (
                            <div className={styles.empty}>Aucun produit en base de données.</div>
                        ) : (
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Parfum</th>
                                        <th>Catégorie</th>
                                        <th>Prix</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.products.map(product => (
                                        <tr key={product.id}>
                                            <td className={styles.productCell}>
                                                <div
                                                    className={styles.productThumbnail}
                                                    style={{ background: product.gradient }}
                                                />
                                                <div>
                                                    <strong>{product.name}</strong><br />
                                                    <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>{product.subtitle}</span>
                                                </div>
                                            </td>
                                            <td>{product.category}</td>
                                            <td>{product.price}€</td>
                                            <td>
                                                <div className={styles.productActions}>
                                                    <button
                                                        className={styles.editBtn}
                                                        onClick={() => {
                                                            setIsEditing(true);
                                                            setCurrentProduct(product);
                                                        }}
                                                    >
                                                        Éditer
                                                    </button>
                                                    <button
                                                        className={styles.deleteBtn}
                                                        onClick={() => deleteProduct(product.id)}
                                                    >
                                                        Supprimer
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                ) : (
                    <div className={styles.tableContainer}>
                        {data.messages.length === 0 ? (
                            <div className={styles.empty}>Aucun message reçu.</div>
                        ) : (
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Expéditeur</th>
                                        <th>Sujet</th>
                                        <th>Message</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.messages.map(msg => (
                                        <tr key={msg.id}>
                                            <td>{new Date(msg.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <strong>{msg.name}</strong><br />
                                                <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>{msg.email}</span>
                                            </td>
                                            <td>{msg.subject}</td>
                                            <td style={{ maxWidth: '300px' }}>{msg.message}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}

                {currentProduct && (
                    <div className={styles.modalOverlay}>
                        <div className={styles.modalContent}>
                            <h2>{isEditing ? 'Éditer le Parfum' : 'Nouveau Parfum'}</h2>
                            <form className={styles.form} onSubmit={handleSubmit}>
                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>ID (Slug)</label>
                                        <input
                                            className={styles.formInput}
                                            value={currentProduct.id}
                                            onChange={e => setCurrentProduct({ ...currentProduct, id: e.target.value })}
                                            disabled={isEditing}
                                            required
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Nom</label>
                                        <input
                                            className={styles.formInput}
                                            value={currentProduct.name}
                                            onChange={e => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Sous-titre</label>
                                    <input
                                        className={styles.formInput}
                                        value={currentProduct.subtitle}
                                        onChange={e => setCurrentProduct({ ...currentProduct, subtitle: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>Prix (€)</label>
                                        <input
                                            type="number"
                                            className={styles.formInput}
                                            value={currentProduct.price}
                                            onChange={e => setCurrentProduct({ ...currentProduct, price: parseFloat(e.target.value) })}
                                            required
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Catégorie</label>
                                        <select
                                            className={styles.formSelect}
                                            value={currentProduct.category}
                                            onChange={e => setCurrentProduct({ ...currentProduct, category: e.target.value })}
                                        >
                                            <option value="Oriental">Oriental</option>
                                            <option value="Floral">Floral</option>
                                            <option value="Amber">Amber</option>
                                            <option value="Woody">Woody</option>
                                            <option value="Fresh">Fresh</option>
                                        </select>
                                    </div>
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Description</label>
                                    <textarea
                                        className={styles.formTextarea}
                                        value={currentProduct.description}
                                        onChange={e => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                                        rows={3}
                                        required
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Ambiance / Mood</label>
                                    <input
                                        className={styles.formInput}
                                        value={currentProduct.mood}
                                        onChange={e => setCurrentProduct({ ...currentProduct, mood: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Gradient CSS</label>
                                    <input
                                        className={styles.formInput}
                                        value={currentProduct.gradient}
                                        onChange={e => setCurrentProduct({ ...currentProduct, gradient: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className={styles.formActions}>
                                    <button
                                        type="button"
                                        className={styles.cancelBtn}
                                        onClick={() => setCurrentProduct(null)}
                                    >
                                        Annuler
                                    </button>
                                    <button type="submit" className={styles.submitBtn}>
                                        {isEditing ? 'Enregistrer' : 'Créer'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
