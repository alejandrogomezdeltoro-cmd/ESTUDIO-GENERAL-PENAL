import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';
import styles from '../styles/Home.module.css';

/* ─── Data ─── */
const AREAS = [
  {
    icon: '⚖',
    title: 'Defensa Penal General',
    desc: 'Asistencia técnica al imputado en todas las etapas del proceso: investigación, juicio oral y recursos.',
  },
  {
    icon: '🏛',
    title: 'Derecho Penal Federal',
    desc: 'Actuación ante la Justicia Federal en todo el territorio nacional. Causas federales de alta complejidad.',
  },
  {
    icon: '💼',
    title: 'Delitos Económicos',
    desc: 'Defraudaciones, estafas, lavado de activos, evasión fiscal y delitos contra la propiedad intelectual.',
  },
  {
    icon: '🔒',
    title: 'Ciberdelitos',
    desc: 'Estafas virtuales, extorsión digital, grooming, violación de datos y fraudes financieros en línea.',
  },
  {
    icon: '⚡',
    title: 'Narcotráfico',
    desc: 'Defensa en causas por tenencia, tráfico y comercialización de estupefacientes en fuero federal y provincial.',
  },
  {
    icon: '🛡',
    title: 'Violencia de Género',
    desc: 'Defensa en causas por violencia doméstica, acoso, femicidio tentado y delitos sexuales.',
  },
];

const STATS = [
  { value: '+10', label: 'Años de Experiencia' },
  { value: '24hs', label: 'Respuesta de Urgencia' },
  { value: 'Prov.', label: 'Santa Fe · Federal' },
  { value: '100%', label: 'Dedicación al Caso' },
];

const FAQS = [
  {
    q: '¿Cuándo debo llamar a un abogado penal?',
    a: 'Inmediatamente al tomar conocimiento de una investigación o detención. El derecho a la defensa técnica opera desde el primer acto del procedimiento. No declarar sin abogado es siempre la decisión correcta.',
  },
  {
    q: '¿Qué es la prisión preventiva y cómo se impugna?',
    a: 'Es una medida cautelar que priva de libertad al imputado durante el proceso. Para dictarla el juez debe verificar riesgo de fuga o entorpecimiento. Se impugna mediante apelación y recursos de casación ante la Cámara correspondiente.',
  },
  {
    q: '¿Atienden causas en otras provincias?',
    a: 'Sí. Ejercemos derecho penal federal en todo el territorio argentino. Para causas en fuero provincial de otras jurisdicciones actuamos en conjunto con letrados locales.',
  },
  {
    q: '¿La primera consulta tiene costo?',
    a: 'La primera consulta es gratuita y sin compromiso. Analizamos tu situación y te explicamos las opciones legales disponibles antes de cualquier acuerdo de honorarios.',
  },
  {
    q: '¿Qué diferencia hay entre el fuero provincial y el federal?',
    a: 'El fuero provincial juzga delitos del Código Penal ordinario en Santa Fe. El fuero federal tiene competencia en delitos que afectan intereses federales: narcotráfico, contrabando, evasión fiscal, corrupción de funcionarios nacionales, entre otros.',
  },
];

/* ─── Hook de scroll reveal ─── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export default function Home() {
  useReveal();

  return (
    <Layout>
      {/* ─── HERO ─── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={`container ${styles.heroContent}`}>
          <p className={`section-label ${styles.heroLabel}`}>Derecho Penal · Rosario · Argentina</p>
          <h1 className={styles.heroTitle}>
            Defensa penal<br />
            <em className={styles.heroItalic}>de alto nivel.</em>
          </h1>
          <p className={styles.heroSub}>
            Estudio jurídico especializado en derecho penal provincial y federal.<br />
            Dr. Alejandro Gómez Del Toro — más de 10 años en los fueros penales de Santa Fe.
          </p>
          <div className={styles.heroActions}>
            <a
              href="https://wa.me/5493412277045?text=Hola,%20necesito%20asesoramiento%20legal%20en%20derecho%20penal."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              Consulta Gratuita
            </a>
            <Link href="/servicios" className={styles.btnOutline}>
              Ver Servicios
            </Link>
          </div>
        </div>
        <div className={styles.heroScroll}>
          <span className={styles.scrollLine} />
          <span className={styles.scrollText}>scroll</span>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className={styles.stats}>
        <div className={`container ${styles.statsGrid}`}>
          {STATS.map((s, i) => (
            <div key={i} className={`${styles.stat} reveal`} style={{ transitionDelay: `${i * 0.1}s` }}>
              <p className={styles.statValue}>{s.value}</p>
              <p className={styles.statLabel}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── INTRO ─── */}
      <section className={styles.intro}>
        <div className={`container ${styles.introGrid}`}>
          <div className={`${styles.introText} reveal`}>
            <p className="section-label">El Estudio</p>
            <div className="gold-line left" />
            <h2 className={styles.introTitle}>
              Cuando la libertad<br />
              <em>está en juego,</em><br />
              la experiencia importa.
            </h2>
          </div>
          <div className={`${styles.introBody} reveal`}>
            <p>
              El Estudio Jurídico Penal Gómez Del Toro brinda defensa técnica a personas imputadas 
              en causas penales de toda índole — desde delitos menores hasta causas federales de alta 
              complejidad.
            </p>
            <p>
              Con sede en Rosario, actuamos ante el Poder Judicial de Santa Fe, el Ministerio Público 
              de la Acusación y la Justicia Federal en todo el territorio argentino.
            </p>
            <p>
              Cada caso recibe atención personalizada, estrategia jurídica sólida y acompañamiento 
              permanente al cliente y su familia.
            </p>
            <Link href="/el-estudio" className={styles.textLink}>
              Conocer el Estudio →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── AREAS ─── */}
      <section className={styles.areas}>
        <div className="container">
          <div className={`${styles.areaHeader} reveal`}>
            <p className="section-label">Áreas de Práctica</p>
            <div className="gold-line left" />
            <h2 className={styles.areaTitle}>Especialización integral<br /><em>en derecho penal</em></h2>
          </div>
          <div className={styles.areasGrid}>
            {AREAS.map((a, i) => (
              <div key={i} className={`${styles.areaCard} reveal`} style={{ transitionDelay: `${(i % 3) * 0.12}s` }}>
                <span className={styles.areaIcon}>{a.icon}</span>
                <h3 className={styles.areaCardTitle}>{a.title}</h3>
                <p className={styles.areaCardDesc}>{a.desc}</p>
              </div>
            ))}
          </div>
          <div className={`${styles.areasFooter} reveal`}>
            <Link href="/areas-de-practica" className={styles.btnOutline}>
              Ver todas las áreas
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TEAM ─── */}
      <section className={styles.team}>
        <div className="container">
          <div className={`${styles.teamHeader} reveal`}>
            <p className="section-label">Nuestro Equipo</p>
            <div className="gold-line left" />
            <h2 className={styles.teamTitle}>Profesionales<br /><em>de la defensa penal</em></h2>
          </div>
          <div className={styles.teamGrid}>
            <div className={`${styles.teamCard} ${styles.teamCardFeatured} reveal`}>
              <div className={styles.teamAvatar}>AGT</div>
              <div className={styles.teamInfo}>
                <h3 className={styles.teamName}>Dr. Alejandro Gómez Del Toro</h3>
                <p className={styles.teamRole}>Director · Abogado Penalista</p>
                <div className={styles.goldLineSmall} />
                <ul className={styles.teamCreds}>
                  <li>Abogado — Universidad Nacional de Rosario (UNR)</li>
                  <li>Especialista en Derecho Penal — UCA</li>
                  <li>Diplomatura en Criminología — UCA (2019)</li>
                  <li>Especialidad en Cibercrimen — UdeMM</li>
                  <li>+10 años en el fuero penal de Santa Fe y el MPA</li>
                  <li>Actuación en causas penales federales en todo el país</li>
                </ul>
              </div>
            </div>
            <div className={`${styles.teamCard} reveal`}>
              <div className={styles.teamAvatar}>AL</div>
              <div className={styles.teamInfo}>
                <h3 className={styles.teamName}>Dr. Agustín Lanzotti</h3>
                <p className={styles.teamRole}>Abogado Penalista</p>
                <div className={styles.goldLineSmall} />
                <ul className={styles.teamCreds}>
                  <li>Abogado — Universidad Nacional de Rosario (UNR)</li>
                  <li>7 años de experiencia en el fuero penal provincial</li>
                  <li>Especialización en causas de violencia interpersonal</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className={styles.faq}>
        <div className={`container ${styles.faqInner}`}>
          <div className={`${styles.faqHeader} reveal`}>
            <p className="section-label">Preguntas Frecuentes</p>
            <div className="gold-line left" />
            <h2 className={styles.faqTitle}>Lo que<br /><em>nos preguntan</em></h2>
          </div>
          <div className={styles.faqList}>
            {FAQS.map((f, i) => (
              <FaqItem key={i} q={f.q} a={f.a} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className={styles.ctaSection}>
        <div className={`container ${styles.ctaInner}`}>
          <p className={`section-label reveal`}>Contacto urgente</p>
          <h2 className={`${styles.ctaTitle} reveal`}>
            ¿Necesitás un abogado<br />
            <em>penalista ahora?</em>
          </h2>
          <p className={`${styles.ctaText} reveal`}>
            Respondemos las 24 horas. Las primeras horas de una causa penal son críticas.
          </p>
          <div className={`${styles.ctaButtons} reveal`}>
            <a
              href="https://wa.me/5493412277045?text=Hola,%20necesito%20asesoramiento%20legal%20urgente%20en%20derecho%20penal."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              WhatsApp — Respuesta Inmediata
            </a>
            <a href="tel:+5493412277045" className={styles.btnOutline}>
              Llamar Ahora
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}

/* ─── FAQ Item con accordion ─── */
function FaqItem({ q, a, delay }) {
  const [open, setOpen] = useToggle(false);
  return (
    <div className={`${styles.faqItem} reveal`} style={{ transitionDelay: `${delay}s` }}>
      <button className={styles.faqQ} onClick={() => setOpen(v => !v)}>
        <span>{q}</span>
        <span className={`${styles.faqIcon} ${open ? styles.faqIconOpen : ''}`}>+</span>
      </button>
      <div className={`${styles.faqA} ${open ? styles.faqAOpen : ''}`}>
        <p>{a}</p>
      </div>
    </div>
  );
}

/* tiny hook */
function useToggle(init) {
  const { useState } = require('react');
  return useState(init);
}
