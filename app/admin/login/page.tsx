'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './login.module.css';

export default function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const res = await fetch('/api/auth/admin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            if (res.ok) {
                // Force a hard navigation to guarantee server components re-evaluate the new cookie
                window.location.href = '/admin';
            } else {
                const data = await res.json();
                setError(data.error || 'Erreur de connexion');
                setIsLoading(false);
            }
        } catch (err) {
            setError('Erreur réseau. Veuillez réessayer.');
            setIsLoading(false);
        }
    };

    return (
        <main className={styles.main}>
            <div className={styles.loginCard}>
                <div className={styles.brand}>
                    <span className={styles.brandName}>MUDRYKA</span>
                    <span className={styles.brandSubtitle}>PORTAIL ADMIN</span>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    {error && <div className={styles.errorMessage}>{error}</div>}

                    <div className={styles.inputGroup}>
                        <label htmlFor="username">Identifiant</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            disabled={isLoading}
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
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className={`btn-primary ${styles.submitBtn}`}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Connexion en cours...' : 'Se connecter'}
                    </button>

                    <p className={styles.helperText}>
                        Demandez vos accès auprès de l'administrateur système si vous ne les avez pas.
                    </p>
                </form>
            </div>

            {/* Background ambient effect */}
            <div className={styles.ambientGlow} />
        </main>
    );
}
