'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './register.module.css';

export default function RegisterPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });

            if (res.ok) {
                router.push('/shop'); // Redirect to shop or a welcome dashboard
                router.refresh();
            } else {
                const data = await res.json();
                setError(data.error || 'Erreur lors de la création du compte');
                setIsLoading(false);
            }
        } catch (err) {
            setError('Erreur réseau. Veuillez réessayer.');
            setIsLoading(false);
        }
    };

    return (
        <main className={styles.main}>
            <div className={`container ${styles.container}`}>
                <div className={styles.formWrapper}>
                    <h1 className={styles.title}>Créer un compte</h1>
                    <p className={styles.subtitle}>
                        Rejoignez le cercle exclusif Mudryka Fragrances pour suivre vos commandes et profiter d'offres privilèges.
                    </p>

                    <form onSubmit={handleSubmit} className={styles.form}>
                        {error && <div className={styles.errorMessage}>{error}</div>}

                        <div className={styles.inputGroup}>
                            <label htmlFor="name">Nom complet</label>
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={isLoading}
                                placeholder="Jean Dupont"
                                required
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="email">Adresse E-mail</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isLoading}
                                placeholder="jean.dupont@email.com"
                                required
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="password">Mot de passe</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading}
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className={`btn-primary ${styles.submitBtn}`}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Création en cours...' : 'Créer mon compte'}
                        </button>
                    </form>

                    <div className={styles.loginPrompt}>
                        Déjà client ? <Link href="/login" className={styles.loginLink}>Connectez-vous ici</Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
