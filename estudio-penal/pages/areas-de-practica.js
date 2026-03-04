import { useEffect } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/Areas.module.css';

const AREAS = [
  {
    category: 'Delitos contra las Personas',
    icon: '⚖',
    items: [
      { title: 'Homicidio', desc: 'Defensa en causas por homicidio doloso, culposo, agravado, tentativa de homicidio y femicidio.' },
      { title: 'Lesiones', desc: 'Lesiones leves, graves y gravísimas, dolosas y culposas. Causas de tránsito con resultado muerte o lesiones.' },
      { title: 'Violencia Familiar', desc: 'Defensa en causas bajo la Ley Provincial 12.569. Restricciones de acercamiento, exclusión del hogar.' },
    ],
  },
  {
    category: 'Delitos contra la Propiedad',
    icon: '🏛',
    items: [
      { title: 'Robo y Hurto', desc: 'Defensa en todas las modalidades agravadas: robo con armas, en banda, en poblado y en banda.' },
      { title: 'Estafas y Defraudaciones', desc: 'Fraudes, estafas, engaños en contratos. Administración infiel y vaciamiento de sociedades.' },
      { title: 'Extorsión', desc: 'Extorsión tradicional y digital (sextorsión, ransomware, amenazas por redes sociales).' },
    ],
  },
  {
    category: 'Delitos Sexuales',
    icon: '🛡',
    items: [
      { title: 'Abuso Sexual', desc: 'Defensa en causas por abuso sexual simple, con acceso carnal y gravemente ultrajante (arts. 119-120 CP).' },
      { title: 'Grooming', desc: 'Contacto sexual telemático con menores. Análisis de evidencia digital y pericial informática.' },
      { title: 'Distribución de Material', desc: 'Causas por tenencia y distribución de material de abuso sexual infantil (CSAM).' },
    ],
  },
  {
    category: 'Derecho Penal Federal',
    icon: '🏛',
    items: [
      { title: 'Narcotráfico', desc: 'Tenencia con fines de comercialización, transporte y tráfico internacional de estupefacientes (Ley 23.737).' },
      { title: 'Lavado de Activos', desc: 'Defensa en causas de lavado de dinero, encubrimiento y blanqueo de capitales (Ley 25.246).' },
      { title: 'Contrabando', desc: 'Importación/exportación ilegal, contrabando agravado y delitos aduaneros (Ley 22.415).' },
      { title: 'Evasión Fiscal', desc: 'Ley Penal Tributaria (27.430). Evasión simple y agravada, apropiación de subsidios, insolvencia fiscal.' },
      { title: 'Corrupción Pública', desc: 'Cohecho, peculado, malversación de caudales públicos y delitos cometidos por funcionarios nacionales.' },
    ],
  },
  {
    category: 'Ciberdelitos',
    icon: '💻',
    items: [
      { title: 'Fraudes Financieros Digitales', desc: 'Phishing, SIM swapping, acceso a home banking y billeteras virtuales. Reclamo contra entidades financieras.' },
      { title: 'Amenazas y Acoso Digital', desc: 'Cyberbullying, stalking digital, amenazas por redes sociales y mensajería instantánea.' },
      { title: 'Violación de Privacidad', desc: 'Acceso ilegítimo a sistemas (art. 153 bis CP), difusión de imágenes íntimas sin consentimiento.' },
    ],
  },
  {
    category: 'Ejecución Penal',
    icon: '📋',
    items: [
      { title: 'Libertad Anticipada', desc: 'Gestión de libertad condicional, libertad asistida y salidas transitorias ante el Juzgado de Ejecución.' },
      { title: 'Domiciliaria', desc: 'Prisión domiciliaria por razones de salud, edad o cuidado de hijos menores.' },
      { title: 'Unificación de Penas', desc: 'Cómputo correcto del tiempo de detención y unificación de condenas múltiples.' },
    ],
  },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export default function AreasDePractica() {
  useReveal();

  return (
    <Layout
      title="Áreas de Práctica"
      description="Áreas de práctica del Estudio Jurídico Penal Gómez Del Toro: delitos contra las personas, propiedad, sexuales, derecho penal federal, ciberdelitos y ejecución penal."
    >
      <div className={styles.pageHeader}>
        <div className="container">
          <p className="section-label">Derecho Penal</p>
          <div className="gold-line left" />
          <h1 className={styles.pageTitle}>
            Áreas de<br />
            <em className="italic gold">práctica</em>
          </h1>
          <p className={styles.pageSubtitle}>
            Actuamos en la totalidad de los delitos previstos en el Código Penal argentino,
            leyes especiales y legislación federal. Fuero provincial de Santa Fe y federal en todo el país.
          </p>
        </div>
      </div>

      <section className={styles.areasSection}>
        <div className="container">
          {AREAS.map((cat, ci) => (
            <div key={ci} className={`${styles.category} reveal`}>
              <div className={styles.catHeader}>
                <span className={styles.catIcon}>{cat.icon}</span>
                <h2 className={styles.catTitle}>{cat.category}</h2>
              </div>
              <div className={styles.catGrid}>
                {cat.items.map((item, ii) => (
                  <div key={ii} className={`${styles.areaCard} reveal`} style={{ transitionDelay: `${ii * 0.08}s` }}>
                    <h3 className={styles.areaTitle}>{item.title}</h3>
                    <p className={styles.areaDesc}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.jurisdiccion}>
        <div className="container">
          <div className={`${styles.jurisGrid} reveal`}>
            <div className={styles.jurisCard}>
              <p className="section-label">Fuero Provincial</p>
              <div className="gold-line left" />
              <h3 className={styles.jurisTitle}>Provincia de Santa Fe</h3>
              <p className={styles.jurisText}>
                Actuamos ante el Poder Judicial de la Provincia de Santa Fe y el Ministerio 
                Público de la Acusación (MPA) en los circuitos judiciales de Rosario, Santa Fe 
                y el interior de la provincia.
              </p>
            </div>
            <div className={styles.jurisCard}>
              <p className="section-label">Fuero Federal</p>
              <div className="gold-line left" />
              <h3 className={styles.jurisTitle}>Todo el País</h3>
              <p className={styles.jurisText}>
                Ejercemos el derecho penal federal ante los Juzgados y Cámaras Federales 
                en todo el territorio argentino. Narcotráfico, lavado de activos, evasión 
                fiscal, corrupción y delitos de jurisdicción federal.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
