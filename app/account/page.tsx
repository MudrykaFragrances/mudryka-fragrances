'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './account.module.css';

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
    status: string;
    total: number;
    items: OrderItem[];
}

interface UserProfile {
    id: string;
    name: string;
    email: string;
    orders: Order[];
}

export default function AccountPage() {
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch('/api/auth/me');
                if (res.ok) {
                    const data = await res.json();
                    setProfile(data.user);
                } else {
                    router.push('/login');
                }
            } catch (error) {
                console.error('Failed to fetch profile', error);
                router.push('/login');
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [router]);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    if (loading) return <div className={styles.main}><div className="container">Chargement...</div></div>;
    if (!profile) return null; // handled by redirect

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Mon Espace</h1>
                        <p className={styles.subtitle}>Bienvenue, {profile.name}</p>
                    </div>
                    <button onClick={handleLogout} className={styles.logoutBtn}>
                        Déconnexion
                    </button>
                </div>

                <div className={styles.grid}>
                    <section className={styles.card}>
                        <h2>Mes Informations</h2>
                        <div className={styles.infoRow}>
                            <span className={styles.label}>Nom</span>
                            <span className={styles.value}>{profile.name}</span>
                        </div>
                        <div className={styles.infoRow}>
                            <span className={styles.label}>Email</span>
                            <span className={styles.value}>{profile.email}</span>
                        </div>
                    </section>

                    <section className={`${styles.card} ${styles.ordersCard}`}>
                        <h2>Historique des Commandes</h2>
                        {profile.orders.length === 0 ? (
                            <p className={styles.empty}>Vous n'avez pas encore passé de commande.</p>
                        ) : (
                            <div className={styles.orderList}>
                                {profile.orders.map(order => (
                                    <div key={order.id} className={styles.orderItem}>
                                        <div className={styles.orderHeader}>
                                            <span className={styles.orderDate}>
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </span>
                                            <span className={`${styles.status} ${styles[`status${order.status}`]}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <div className={styles.orderProducts}>
                                            {order.items.map(item => (
                                                <div key={item.id} className={styles.product}>
                                                    {item.quantity}x {item.name} ({item.volume})
                                                </div>
                                            ))}
                                        </div>
                                        <div className={styles.orderTotal}>
                                            Total: {order.total}€
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
}
