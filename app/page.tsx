import Link from 'next/link';
import { products } from './data/products';
import styles from './home.module.css';
import ProductCard from './components/ProductCard';

const featuredProducts = products.filter(p => p.featured).slice(0, 4);

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroOrb1} />
          <div className={styles.heroOrb2} />
          <div className={styles.heroLines} />
        </div>
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>Maison de Parfums depuis 2010</p>
          <h1 className={styles.heroTitle}>
            L&apos;Art du<br />
            <em>Parfum Rare</em>
          </h1>
          <div className={styles.goldLine} />
          <p className={styles.heroDesc}>
            Chaque flacon est une promesse — celle d&apos;un voyage sensoriel<br />
            vers les confins du monde, distillé en une seule essence.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/shop" className="btn-primary">
              <span>Découvrir la Collection</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/about" className="btn-secondary">
              <span>Notre Histoire</span>
            </Link>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>14</span>
              <span className={styles.statLabel}>Créations</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>32</span>
              <span className={styles.statLabel}>Pays</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>10K+</span>
              <span className={styles.statLabel}>Clients</span>
            </div>
          </div>
        </div>

        <div className={styles.heroFlacon}>
          <div className={styles.flaconGlow} />
          <div className={styles.flaconBody}>
            <div className={styles.flaconCap} />
            <div className={styles.flaconNeck} />
            <div className={styles.flaconBottle}>
              <div className={styles.flaconLiquid} />
              <div className={styles.flaconLabel}>
                <span className={styles.flaconBrand}>M</span>
                <span className={styles.flaconName}>UDRYKA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Strip */}
      <div className={styles.strip}>
        <div className={styles.stripInner}>
          {['Oud Précieux', 'Rose de Damas', 'Ambre Doré', 'Santal Sacré', 'Iris Violet', 'Vétiver Fumé'].map((note, i) => (
            <span key={i} className={styles.stripItem}>
              <span className={styles.stripDot}>✦</span>
              {note}
            </span>
          ))}
          {['Oud Précieux', 'Rose de Damas', 'Ambre Doré', 'Santal Sacré', 'Iris Violet', 'Vétiver Fumé'].map((note, i) => (
            <span key={`dup-${i}`} className={styles.stripItem} aria-hidden>
              <span className={styles.stripDot}>✦</span>
              {note}
            </span>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <section className={`${styles.section} section`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className="section-subtitle">Nos Créations</p>
            <h2 className="section-title">La Collection Signature</h2>
            <div className="gold-line" />
            <p className={styles.sectionDesc}>
              Des fragrances nées de la rencontre entre des ingrédients rares et un savoir-faire ancestral.
            </p>
          </div>

          <div className={styles.productsGrid}>
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className={styles.viewAll}>
            <Link href="/shop" className="btn-secondary">
              <span>Voir Toute la Collection</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className={styles.philosophy}>
        <div className={styles.philosophyBg} />
        <div className="container">
          <div className={styles.philosophyGrid}>
            <div className={styles.philosophyText}>
              <p className="section-subtitle">Notre Philosophie</p>
              <h2 className="section-title">Quand l&apos;excellence<br />devient une obsession</h2>
              <div className="gold-line" />
              <p className={styles.philosophyDesc}>
                Chaque parfum Mudryka est le résultat d&apos;une quête insatiable de perfection.
                Nous voyageons aux quatre coins du monde pour sélectionner les matières premières les plus précieuses,
                que nous confions à nos maîtres parfumeurs pour créer des œuvres olfactives uniques.
              </p>
              <div className={styles.features}>
                {[
                  { icon: '◈', title: 'Ingrédients Rares', desc: 'Sélectionnés à la source dans 20 pays' },
                  { icon: '◈', title: 'Artisanat Maison', desc: 'Créé et élaboré dans nos ateliers parisiens' },
                  { icon: '◈', title: 'Éditions Limitées', desc: 'Chaque flacon est numéroté et unique' },
                ].map((f, i) => (
                  <div key={i} className={styles.feature}>
                    <span className={styles.featureIcon}>{f.icon}</span>
                    <div>
                      <h4 className={styles.featureTitle}>{f.title}</h4>
                      <p className={styles.featureDesc}>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-secondary">
                <span>En Savoir Plus</span>
              </Link>
            </div>
            <div className={styles.philosophyVisual}>
              <div className={styles.visualCard}>
                <div className={styles.visualInner}>
                  <div className={styles.scentWave1} />
                  <div className={styles.scentWave2} />
                  <div className={styles.scentWave3} />
                  <p className={styles.visualQuote}>
                    &ldquo;Un parfum est un poème<br />dont l&apos;âme est l&apos;essence.&rdquo;
                  </p>
                  <span className={styles.visualAuthor}>— Maison Mudryka</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaBannerBg} />
        <div className="container">
          <div className={styles.ctaContent}>
            <p className="section-subtitle">Offre Exclusive</p>
            <h2 className={styles.ctaTitle}>Découvrez Votre Signature Olfactive</h2>
            <p className={styles.ctaDesc}>
              Recevez des échantillons gratuits avec chaque commande. Livraison offerte dès 150€.
            </p>
            <Link href="/shop" className="btn-primary">
              <span>Commencer l&apos;Exploration</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
