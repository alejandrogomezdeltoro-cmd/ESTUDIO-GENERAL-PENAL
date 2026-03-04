import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/Contacto.module.css';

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

export default function Contacto() {
  useReveal();
  const [form, setForm] = useState({ nombre: '', telefono: '', email: '', asunto: '', mensaje: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Consulta desde el sitio web\n\nNombre: ${form.nombre}\nTeléfono: ${form.telefono}\nEmail: ${form.email}\nAsunto: ${form.asunto}\n\n${form.mensaje}`
    );
    window.open(`https://wa.me/5493412277045?text=${text}`, '_blank');
    setSent(true);
  };

  return (
    <Layout
      title="Contacto"
      description="Contactá al Estudio Jurídico Penal Gómez Del Toro. Rosario, Santa Fe. WhatsApp, teléfono y consulta online. Primera consulta gratuita."
    >
      <div className={styles.pageHeader}>
        <div className="container">
          <p className="section-label">Contacto</p>
          <div className="gold-line left" />
          <h1 className={styles.pageTitle}>
            Hablemos<br />
            <em className="italic gold">de tu caso.</em>
          </h1>
          <p className={styles.pageSubtitle}>
            Primera consulta gratuita. Respuesta inmediata.
          </p>
        </div>
      </div>

      <section className={styles.contactSection}>
        <div className={`container ${styles.contactGrid}`}>

          {/* Info */}
          <div className={`${styles.contactInfo} reveal`}>
            <div className={styles.infoBlock}>
              <p className={styles.infoLabel}>WhatsApp</p>
              <a
                href="https://wa.me/5493412277045?text=Hola,%20necesito%20asesoramiento%20en%20derecho%20penal."
                target="_blank"
                rel="noopener noreferrer"
                className={styles.infoValue}
              >
                +54 9 341 227-7045
              </a>
              <p className={styles.infoNote}>Respuesta inmediata · 24 horas</p>
            </div>

            <div className={styles.infoBlock}>
              <p className={styles.infoLabel}>Email</p>
              <a href="mailto:contacto@estudiojuridicopenal.com.ar" className={styles.infoValue}>
                contacto@estudiojuridicopenal.com.ar
              </a>
            </div>

            <div className={styles.infoBlock}>
              <p className={styles.infoLabel}>Ubicación</p>
              <p className={styles.infoValueStatic}>Rosario, Santa Fe</p>
              <p className={styles.infoNote}>Argentina</p>
            </div>

            <div className={styles.infoBlock}>
              <p className={styles.infoLabel}>Jurisdicción</p>
              <p className={styles.infoValueStatic}>Provincia de Santa Fe</p>
              <p className={styles.infoNote}>Derecho penal federal · todo el país</p>
            </div>

            <div className={styles.urgente}>
              <p className={styles.urgenteTitle}>¿Caso urgente?</p>
              <p className={styles.urgenteText}>
                En casos de detención o citación policial, contactanos inmediatamente.
                No declarar sin asistencia letrada es siempre la decisión correcta.
              </p>
              <a
                href="https://wa.me/5493412277045?text=URGENTE:%20necesito%20asistencia%20legal%20inmediata."
                target="_blank"
                rel="noopener noreferrer"
                className={styles.urgenteCta}
              >
                Contacto de Urgencia
              </a>
            </div>
          </div>

          {/* Form */}
          <div className={`${styles.formWrap} reveal`}>
            {sent ? (
              <div className={styles.sentMsg}>
                <p className={styles.sentTitle}>¡Gracias!</p>
                <p className={styles.sentText}>
                  Tu consulta fue enviada por WhatsApp. Te respondemos a la brevedad.
                </p>
                <button className={styles.btnReset} onClick={() => setSent(false)}>
                  Nueva consulta
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <p className={styles.formTitle}>Enviá tu consulta</p>
                <p className={styles.formSubtitle}>Se enviará directamente a nuestro WhatsApp.</p>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Nombre *</label>
                    <input
                      className={styles.formInput}
                      type="text"
                      name="nombre"
                      required
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Teléfono</label>
                    <input
                      className={styles.formInput}
                      type="tel"
                      name="telefono"
                      value={form.telefono}
                      onChange={handleChange}
                      placeholder="+54 9 ..."
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Email</label>
                  <input
                    className={styles.formInput}
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Asunto *</label>
                  <select
                    className={styles.formInput}
                    name="asunto"
                    required
                    value={form.asunto}
                    onChange={handleChange}
                  >
                    <option value="">Seleccioná una opción</option>
                    <option>Defensa del imputado</option>
                    <option>Prisión preventiva / libertad</option>
                    <option>Causa penal federal</option>
                    <option>Delito económico</option>
                    <option>Ciberdelito / estafa virtual</option>
                    <option>Violencia de género</option>
                    <option>Ejecución penal</option>
                    <option>Representación de la víctima</option>
                    <option>Otro</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Descripción del caso *</label>
                  <textarea
                    className={`${styles.formInput} ${styles.formTextarea}`}
                    name="mensaje"
                    required
                    value={form.mensaje}
                    onChange={handleChange}
                    placeholder="Describí brevemente tu situación..."
                    rows={5}
                  />
                </div>

                <button type="submit" className={styles.formSubmit}>
                  Enviar por WhatsApp
                </button>

                <p className={styles.formDisclaimer}>
                  La información enviada es confidencial. No constituye asesoramiento jurídico formal.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
