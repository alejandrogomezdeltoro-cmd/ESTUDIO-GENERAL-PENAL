import { useEffect } from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';
import styles from '../styles/Servicios.module.css';

const SERVICES = [
  {
    num: '01',
    title: 'Defensa del Imputado',
    desc: 'Representación técnica desde el primer acto procesal. Asistimos al imputado durante la investigación penal preparatoria, el juicio oral y la etapa recursiva ante las Cámaras y el Tribunal Superior.',
    items: [
      'Asistencia en declaración indagatoria y audiencias imputativas',
      'Control de legalidad de detenciones y allanamientos',
      'Estrategia de defensa integral',
      'Recursos de apelación y casación',
      'Acuerdos de juicio abreviado',
    ],
  },
  {
    num: '02',
    title: 'Medidas Cautelares y Libertad',
    desc: 'Actuamos para obtener la libertad del imputado o morigerar las condiciones de detención cuando la prisión preventiva resulta improcedente o excesiva.',
    items: [
      'Impugnación de la prisión preventiva',
      'Excarcelación y exención de prisión',
      'Morigeración: domiciliaria, monitoreo electrónico',
      'Cese de internación psiquiátrica coactiva',
      'Recursos ante la Cámara y el STJSF',
    ],
  },
  {
    num: '03',
    title: 'Derecho Penal Federal',
    desc: 'Defensa técnica ante la Justicia Federal en todo el territorio argentino. Causas de alta complejidad que exceden la jurisdicción provincial.',
    items: [
      'Narcotráfico y lavado de activos',
      'Contrabando e infracciones aduaneras',
      'Evasión fiscal (Ley Penal Tributaria)',
      'Corrupción de funcionarios nacionales',
      'Delitos contra el orden constitucional',
    ],
  },
  {
    num: '04',
    title: 'Delitos Económicos y Financieros',
    desc: 'Defensa especializada en delitos de cuello blanco, defraudaciones y fraudes de alta complejidad técnica y patrimonial.',
    items: [
      'Estafas y defraudaciones (arts. 172-174 CP)',
      'Administración infiel y vaciamiento empresarial',
      'Fraudes en licitaciones y contratos públicos',
      'Insolvencia fraudulenta',
      'Delitos cambiarios y financieros',
    ],
  },
  {
    num: '05',
    title: 'Ciberdelitos y Fraudes Digitales',
    desc: 'Estudio pionero en la defensa y representación de víctimas en causas de delitos informáticos. Articulamos denuncia penal con reclamo civil contra entidades financieras.',
    items: [
      'Estafas virtuales y phishing',
      'SIM swapping y WhatsApp clonado',
      'Extorsión y sextorsión digital',
      'Grooming y delitos sexuales en línea',
      'Reclamo contra bancos y fintech por falta de seguridad',
    ],
  },
  {
    num: '06',
    title: 'Violencia de Género y Delitos Sexuales',
    desc: 'Defensa en causas de violencia doméstica, femicidio tentado, abuso sexual y acoso. Conocimiento profundo de los protocolos de género y la perspectiva de los tribunales especializados.',
    items: [
      'Defensa en causas de violencia familiar (Ley 12.569)',
      'Delitos sexuales (arts. 119-130 CP)',
      'Impugnación de medidas de restricción de acercamiento',
      'Causas ante el fuero especializado de género',
      'Estrategia frente a pericias psicológicas',
    ],
  },
  {
    num: '07',
    title: 'Ejecución Penal',
    desc: 'Acompañamiento jurídico durante el cumplimiento de la pena. Trabajamos para garantizar los derechos del condenado y gestionar los institutos de la ejecución.',
    items: [
      'Libertad condicional y libertad asistida',
      'Salidas transitorias y semilibertad',
      'Prisión domiciliaria por razones humanitarias',
      'Unificación de penas',
      'Recursos ante el Juez de Ejecución',
    ],
  },
  {
    num: '08',
    title: 'Representación de la Víctima',
    desc: 'Ejercemos la acción penal en representación de la víctima o querellante. Intervención activa en la investigación y control del accionar fiscal.',
    items: [
      'Querella criminal en delitos de acción pública',
      'Control y colaboración con la fiscalía',
      'Reclamo de daños y perjuicios en sede penal',
      'Medidas cautelares sobre bienes del imputado',
      'Recursos autónomos del querellante',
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

export default function Servicios() {
  useReveal();

  return (
    <Layout
      title="Servicios"
      description="Servicios de derecho penal: defensa del imputado, prisión preventiva, fuero federal, delitos económicos, ciberdelitos, violencia de género y ejecución penal."
    >
      {/* Header */}
      <div className={styles.pageHeader}>
        <div className="container">
          <p className="section-label">Servicios Legales</p>
          <div className="gold-line left" />
          <h1 className={styles.pageTitle}>
            Defensa penal<br />
            <em className="italic gold">en todas sus formas</em>
          </h1>
          <p className={styles.pageSubtitle}>
            Brindamos asistencia jurídica especializada en todas las etapas del proceso penal,
            tanto en el fuero provincial de Santa Fe como en el fuero federal de todo el país.
          </p>
        </div>
      </div>

      {/* Services list */}
      <section className={styles.servicesList}>
        <div className="container">
          {SERVICES.map((s, i) => (
            <div
              key={i}
              className={`${styles.serviceRow} reveal`}
              style={{ transitionDelay: `${(i % 4) * 0.1}s` }}
            >
              <div className={styles.serviceNum}>{s.num}</div>
              <div className={styles.serviceMain}>
                <h2 className={styles.serviceTitle}>{s.title}</h2>
                <p className={styles.serviceDesc}>{s.desc}</p>
                <ul className={styles.serviceItems}>
                  {s.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <p className={`section-label reveal`}>Consulta sin cargo</p>
          <h2 className={`${styles.ctaTitle} reveal`}>
            Primera consulta <em className="italic gold">gratuita</em>
          </h2>
          <p className={`${styles.ctaText} reveal`}>
            Analizamos tu caso, evaluamos la estrategia legal más conveniente y te explicamos
            todas las opciones disponibles — sin compromiso.
          </p>
          <div className={`${styles.ctaButtons} reveal`}>
            <a
              href="https://wa.me/5493412277045?text=Hola,%20quiero%20consultar%20sobre%20un%20caso%20penal."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              Consultar por WhatsApp
            </a>
            <Link href="/contacto" className={styles.btnOutline}>
              Más formas de contacto
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
