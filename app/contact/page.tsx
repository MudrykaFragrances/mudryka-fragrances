'use client';

import { useState } from 'react';
import styles from './contact.module.css';

export default function ContactPage() {
    const [sent, setSent] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        // Map 'id' of HTML elements to 'name' in state for consistency
        const fieldName = id === 'nom' ? 'name' : id === 'sujet' ? 'subject' : id;
        setFormData(prev => ({ ...prev, [fieldName]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/messages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setSent(true);
            } else {
                alert('Erreur lors de l\'envoi. Veuillez réessayer.');
            }
        } catch (error) {
            console.error('Contact error:', error);
            alert('Une erreur est survenue.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <div className={styles.heroBg} />
                <div className={styles.heroContent}>
                    <p className="section-subtitle">Parlons Parfum</p>
                    <h1 className="section-title">Nous Contacter</h1>
                    <div className="gold-line" style={{ margin: '1.5rem auto' }} />
                    <p className={styles.heroDesc}>
                        Notre équipe est à votre disposition pour vous accompagner dans votre voyage olfactif.
                    </p>
                </div>
            </section>

            <section className={styles.content}>
                <div className="container">
                    <div className={styles.grid}>
                        <div className={styles.info}>
                            <h2 className={styles.infoTitle}>Maison Mudryka Paris</h2>
                            <p className={styles.infoSubtitle}>
                                Venez nous rendre visite dans notre boutique atelier, au cœur du Marais parisien.
                            </p>
                            <div className={styles.details}>
                                {[
                                    {
                                        icon: (
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                                            </svg>
                                        ),
                                        label: 'Adresse',
                                        value: '14 Rue des Rosiers, 75004 Paris',
                                    },
                                    {
                                        icon: (
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.49 11.1 19.79 19.79 0 011.42 2.5 2 2 0 013.4.5h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.91 7.91a16 16 0 006.18 6.18l1.27-1.76a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14z" />
                                            </svg>
                                        ),
                                        label: 'Téléphone',
                                        value: '+33 1 42 78 65 90',
                                    },
                                    {
                                        icon: (
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                                            </svg>
                                        ),
                                        label: 'Email',
                                        value: 'contact@mudryka.com',
                                    },
                                    {
                                        icon: (
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                            </svg>
                                        ),
                                        label: 'Horaires',
                                        value: 'Lun–Sam : 10h–19h\nDim : 11h–17h',
                                    },
                                ].map((d, i) => (
                                    <div key={i} className={styles.detail}>
                                        <div className={styles.detailIcon}>{d.icon}</div>
                                        <div>
                                            <p className={styles.detailLabel}>{d.label}</p>
                                            <p className={styles.detailValue}>{d.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.formWrapper}>
                            {sent ? (
                                <div className={styles.successMsg}>
                                    <span className={styles.successIcon}>✦</span>
                                    <h3 className={styles.successTitle}>Message Envoyé</h3>
                                    <p className={styles.successDesc}>
                                        Merci pour votre message. Notre équipe vous répondra dans les 24 heures.
                                    </p>
                                </div>
                            ) : (
                                <form className={styles.form} onSubmit={handleSubmit}>
                                    <div className={styles.formRow}>
                                        <div className={styles.field}>
                                            <label htmlFor="nom" className={styles.label}>Nom</label>
                                            <input
                                                id="nom"
                                                type="text"
                                                className={styles.input}
                                                placeholder="Votre nom"
                                                required
                                                value={formData.name}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className={styles.field}>
                                            <label htmlFor="email" className={styles.label}>Email</label>
                                            <input
                                                id="email"
                                                type="email"
                                                className={styles.input}
                                                placeholder="votre@email.com"
                                                required
                                                value={formData.email}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div className={styles.field}>
                                        <label htmlFor="sujet" className={styles.label}>Sujet</label>
                                        <select
                                            id="sujet"
                                            className={styles.input}
                                            value={formData.subject}
                                            onChange={handleInputChange}
                                            required
                                        >
                                            <option value="" disabled>Choisissez un sujet</option>
                                            <option>Commande & Livraison</option>
                                            <option>Conseil Olfactif</option>
                                            <option>Partenariat Press</option>
                                            <option>Autre</option>
                                        </select>
                                    </div>
                                    <div className={styles.field}>
                                        <label htmlFor="message" className={styles.label}>Message</label>
                                        <textarea
                                            id="message"
                                            className={`${styles.input} ${styles.textarea}`}
                                            placeholder="Dites-nous tout..."
                                            rows={5}
                                            required
                                            value={formData.message}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <button type="submit" className="btn-primary" disabled={isSubmitting} style={{ width: '100%', justifyContent: 'center' }}>
                                        <span>{isSubmitting ? 'Envoi en cours...' : 'Envoyer le Message'}</span>
                                        {!isSubmitting && (
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M5 12h14M12 5l7 7-7 7" />
                                            </svg>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
