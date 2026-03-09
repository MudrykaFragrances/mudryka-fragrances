import styles from './about.module.css';

export const metadata = {
    title: 'Notre Histoire — Mudryka Fragrances',
    description: 'Découvrez l\'histoire de la Maison Mudryka et notre passion pour les parfums de luxe.',
};

const milestones = [
    { year: '2010', title: 'La Fondation', desc: 'Naissance de la Maison Mudryka dans un atelier parisien du Marais.' },
    { year: '2013', title: 'Première Collection', desc: 'Lancement de 3 fragrances d\'exception, sélectionnées parmi 200 essais.' },
    { year: '2016', title: 'Expansion Mondiale', desc: 'Présence dans 15 pays à travers des partenaires de prestige.' },
    { year: '2020', title: 'L\'Âge d\'Or', desc: 'Notre collection Noir Oud primée Meilleur Parfum Oriental de l\'année.' },
    { year: '2024', title: 'Aujourd\'hui', desc: 'Plus de 10 000 âmes unies par notre vision du parfum comme art de vivre.' },
];

export default function AboutPage() {
    return (
        <main className={styles.main}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.heroBg} />
                <div className={styles.heroContent}>
                    <p className="section-subtitle">Maison de Haute Parfumerie</p>
                    <h1 className="section-title">Notre Histoire</h1>
                    <div className="gold-line" style={{ margin: '1.5rem auto' }} />
                    <p className={styles.heroDesc}>
                        Depuis 2010, Mudryka incarne l&apos;excellence olfactive — <br className={styles.br} />
                        un mariage entre traditions ancestrales et création contemporaine.
                    </p>
                </div>
            </section>

            {/* Story */}
            <section className={`section ${styles.storySection}`}>
                <div className="container">
                    <div className={styles.storyGrid}>
                        <div className={styles.storyText}>
                            <p className="section-subtitle">L&apos;Origine</p>
                            <h2 className="section-title">Une Obsession<br />pour la Perfection</h2>
                            <div className="gold-line" />
                            <p className={styles.p}>
                                Mudryka est née d&apos;une conviction simple mais absolue : le parfum peut transcender le temps,
                                éveiller des émotions enfouies et révéler l&apos;essence d&apos;un être.
                            </p>
                            <p className={styles.p}>
                                Notre fondatrice, Elena Mudryka, après des années passées à parcourir les souks de Marrakech,
                                les distilleries de Grasse et les forêts de Mysore, a décidé de créer une maison qui
                                rassemble le meilleur du monde dans chaque flacon.
                            </p>
                            <p className={styles.p}>
                                Mudryka n&apos;est pas simplement une marque de parfum — c&apos;est un sanctuaire olfactif
                                où chaque création est une œuvre d&apos;art.
                            </p>
                        </div>
                        <div className={styles.storyVisual}>
                            <div className={styles.visualFrame}>
                                <div className={styles.frameInner}>
                                    <div className={styles.frameOrb} />
                                    <blockquote className={styles.quote}>
                                        &ldquo;Le parfum, c&apos;est la mémoire du futur.&rdquo;
                                    </blockquote>
                                    <cite className={styles.quoteAuthor}>— Elena Mudryka, Fondatrice</cite>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className={styles.timelineSection}>
                <div className={styles.timelineBg} />
                <div className="container">
                    <div className={styles.timelineHeader}>
                        <p className="section-subtitle">Notre Parcours</p>
                        <h2 className="section-title">Les Jalons de la Maison</h2>
                        <div className="gold-line" style={{ margin: '1.5rem auto' }} />
                    </div>
                    <div className={styles.timeline}>
                        {milestones.map((m, i) => (
                            <div key={i} className={`${styles.milestone} ${i % 2 === 0 ? styles.milestoneLeft : styles.milestoneRight}`}>
                                <div className={styles.milestoneContent}>
                                    <span className={styles.milestoneYear}>{m.year}</span>
                                    <h3 className={styles.milestoneTitle}>{m.title}</h3>
                                    <p className={styles.milestoneDesc}>{m.desc}</p>
                                </div>
                                <div className={styles.milestoneDot} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section id="artisanat" className={`section ${styles.valuesSection}`}>
                <div className="container">
                    <div className={styles.valuesHeader}>
                        <p className="section-subtitle">Nos Valeurs</p>
                        <h2 className="section-title">Ce Qui Nous Définit</h2>
                        <div className="gold-line" style={{ margin: '1.5rem auto' }} />
                    </div>
                    <div className={styles.valuesGrid}>
                        {[
                            {
                                icon: '◈',
                                title: 'Artisanat Maison',
                                desc: 'Chaque parfum est élaboré à la main dans nos ateliers de Paris, par des nez formés aux plus grandes écoles de parfumerie.',
                            },
                            {
                                icon: '◈',
                                title: 'Ingrédients Rares',
                                desc: 'Nous sourçons nos matières premières directement auprès des producteurs, garantissant une qualité et une traçabilité irréprochables.',
                            },
                            {
                                icon: '◈',
                                title: 'Durabilité',
                                desc: 'Nos flacons sont conçus pour être rechargés et transmis de génération en génération. La beauté n\'a pas à être éphémère.',
                            },
                            {
                                icon: '◈',
                                title: 'Exclusivité',
                                desc: 'Toutes nos créations sont produites en éditions limitées, préservant le caractère unique et précieux de chaque flacon.',
                            },
                        ].map((v, i) => (
                            <div key={i} className={styles.valueCard}>
                                <span className={styles.valueIcon}>{v.icon}</span>
                                <h3 className={styles.valueTitle}>{v.title}</h3>
                                <p className={styles.valueDesc}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
