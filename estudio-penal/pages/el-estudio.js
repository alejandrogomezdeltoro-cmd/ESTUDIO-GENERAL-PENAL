import { useEffect } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/ElEstudio.module.css';

const VALORES = [
  { title: 'Rigor Técnico', desc: 'Cada caso exige el máximo dominio del derecho penal sustantivo y procesal. La defensa eficaz se construye sobre argumentos sólidos y prueba sólida.' },
  { title: 'Compromiso Personal', desc: 'El cliente no es un expediente. Acompañamos a la persona y a su familia en uno de los momentos más difíciles de su vida.' },
  { title: 'Transparencia', desc: 'Información clara sobre el estado del proceso, los riesgos y las expectativas reales. Sin promesas imposibles.' },
  { title: 'Independencia', desc: 'La estrategia defensiva se define exclusivamente en función del interés del cliente, sin condicionamientos externos.' },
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

export default function ElEstudio() {
  useReveal();

  return (
    <Layout
      title="El Estudio"
      description="Estudio Jurídico Penal Gómez Del Toro. Conocé al equipo, nuestra trayectoria y los valores que guían nuestra práctica jurídica."
    >
      {/* Header */}
      <div className={styles.pageHeader}>
        <div className="container">
          <p className="section-label">El Estudio</p>
          <div className="gold-line left" />
          <h1 className={styles.pageTitle}>
            Defensa penal con<br />
            <em className="italic gold">más de una década</em><br />
            de trayectoria.
          </h1>
        </div>
      </div>

      {/* Historia */}
      <section className={styles.historia}>
        <div className={`container ${styles.historiaGrid}`}>
          <div className={`${styles.historiaText} reveal`}>
            <p className="section-label">Quiénes Somos</p>
            <div className="gold-line left" />
            <p className={styles.historiaPara}>
              El Estudio Jurídico Penal Gómez Del Toro nació de la convicción de que una 
              defensa técnica de calidad es el mejor garante del Estado de Derecho. Fundado 
              por el Dr. Alejandro Gómez Del Toro en Rosario, el estudio se especializó 
              progresivamente en todas las ramas del derecho penal.
            </p>
            <p className={styles.historiaPara}>
              Desde sus inicios actuó en el fuero penal del Poder Judicial de Santa Fe y 
              el Ministerio Público de la Acusación. Con el tiempo amplió su práctica al 
              fuero federal, atendiendo causas de alta complejidad en todo el territorio argentino.
            </p>
            <p className={styles.historiaPara}>
              Hoy el estudio cuenta con un equipo consolidado que combina experiencia 
              institucional y actualización constante, con especial énfasis en delitos 
              económicos, ciberdelitos y causas federales de narcotráfico y corrupción.
            </p>
          </div>
          <div className={`${styles.historiaQuote} reveal`}>
            <blockquote className={styles.quote}>
              "El derecho a la defensa no es un obstáculo para la justicia —
              <em> es su condición de posibilidad.</em>"
            </blockquote>
            <p className={styles.quoteAuthor}>Dr. Alejandro Gómez Del Toro</p>
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section className={styles.equipo}>
        <div className="container">
          <div className={`${styles.equipoHeader} reveal`}>
            <p className="section-label">Equipo</p>
            <div className="gold-line left" />
            <h2 className={styles.equipoTitle}>Los profesionales<br /><em className="italic">del estudio</em></h2>
          </div>

          {/* Director */}
          <div className={`${styles.directorCard} reveal`}>
            <div className={styles.directorAvatar}>AGT</div>
            <div className={styles.directorInfo}>
              <h3 className={styles.directorName}>Dr. Alejandro Gómez Del Toro</h3>
              <p className={styles.directorRole}>Director · Abogado Penalista</p>
              <div style={{ width: 40, height: 1, background: 'rgba(201,168,76,0.4)', margin: '1rem 0' }} />
              <div className={styles.directorGrid}>
                <div>
                  <p className={styles.credLabel}>Formación Académica</p>
                  <ul className={styles.credList}>
                    <li>Abogado — Universidad Nacional de Rosario (UNR)</li>
                    <li>Especialista en Derecho Penal — Universidad Católica Argentina (UCA)</li>
                    <li>Diplomatura en Criminología — UCA (2019)</li>
                    <li>Especialidad en Cibercrimen — Universidad de la Marina Mercante (UdeMM)</li>
                  </ul>
                </div>
                <div>
                  <p className={styles.credLabel}>Experiencia</p>
                  <ul className={styles.credList}>
                    <li>Más de 10 años en el fuero penal del Poder Judicial de Santa Fe</li>
                    <li>Actuación ante el Ministerio Público de la Acusación (MPA)</li>
                    <li>Causas penales federales en todo el territorio nacional</li>
                    <li>Especialización en delitos económicos, ciberdelitos y narcotráfico</li>
                    <li>Litigante en juicios orales de alta complejidad</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Colaborador */}
          <div className={`${styles.colegaCard} reveal`}>
            <div className={styles.colegaAvatar}>AL</div>
            <div className={styles.colegaInfo}>
              <h3 className={styles.colegaName}>Dr. Agustín Lanzotti</h3>
              <p className={styles.colegaRole}>Abogado Penalista</p>
              <div style={{ width: 40, height: 1, background: 'rgba(201,168,76,0.3)', margin: '0.8rem 0' }} />
              <ul className={styles.credList}>
                <li>Abogado — Universidad Nacional de Rosario (UNR)</li>
                <li>7 años de experiencia en el fuero penal provincial de Santa Fe</li>
                <li>Especialización en causas de violencia interpersonal y de género</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className={styles.valores}>
        <div className="container">
          <div className={`${styles.valoresHeader} reveal`}>
            <p className="section-label">Valores</p>
            <div className="gold-line left" />
            <h2 className={styles.valoresTitle}>Los principios que<br /><em className="italic gold">guían nuestra práctica</em></h2>
          </div>
          <div className={styles.valoresGrid}>
            {VALORES.map((v, i) => (
              <div key={i} className={`${styles.valorCard} reveal`} style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className={styles.valorNum}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className={styles.valorTitle}>{v.title}</h3>
                <p className={styles.valorDesc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
