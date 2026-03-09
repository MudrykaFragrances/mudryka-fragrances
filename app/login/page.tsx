'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from '../register/register.module.css';

export default function LoginPage() {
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
            const res = await fetch('/api/auth/userlogin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (res.ok) {
                router.push('/shop'); // Redirect to shop or a welcome dashboard
                router.refresh();
            } else {
                const data = await res.json();
                setError(data.error || 'Identifiants incorrects');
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
                <div className={styles.formWrapper} style={{ maxWidth: '400px' }}>
                    <h1 className={styles.title} style={{ fontSize: '2rem' }}>Connexion</h1>
                    <p className={styles.subtitle} style={{ marginBottom: '1.5rem' }}>
                        Accédez à votre espace Mudryka
                    </p>

                    <form onSubmit={handleSubmit} className={styles.form}>
                        {error && <div className={styles.errorMessage}>{error}</div>}

                        <div className={styles.inputGroup}>
                            <label htmlFor="email">Adresse E-mail</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isLoading}
                                placeholder="votre.email@exemple.com"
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
                            {isLoading ? 'Connexion...' : 'Se connecter'}
                        </button>
                    </form>

                    <div className={styles.loginPrompt}>
                        Nouveau chez Mudryka ? <Link href="/register" className={styles.loginLink}>Créer un compte</Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
