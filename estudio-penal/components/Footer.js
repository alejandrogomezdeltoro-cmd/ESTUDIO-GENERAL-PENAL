import Link from 'next/link';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <div className="footer__logo">Gómez Del Toro <span>&</span> Asociados</div>
              <div className="footer__logo-sub">Estudio Jurídico Penal</div>
              <p className="footer__tagline">
                Defensa penal estratégica con más de 10 años de experiencia en el fuero penal de la provincia de Santa Fe y jurisdicción federal en toda Argentina.
              </p>
              <div className="footer__social">
                <a href="https://wa.me/5493412277045" target="_blank" rel="noopener noreferrer" className="footer__social-icon" aria-label="WhatsApp">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title">Navegación</h4>
              <ul className="footer__nav">
                <li><Link href="/">Inicio</Link></li>
                <li><Link href="/servicios">Servicios</Link></li>
                <li><Link href="/about">El Estudio</Link></li>
                <li><Link href="/contacto">Contacto</Link></li>
              </ul>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title">Áreas de Práctica</h4>
              <ul className="footer__nav">
                <li><Link href="/servicios#defensa">Defensa Penal</Link></li>
                <li><Link href="/servicios#federal">Derecho Penal Federal</Link></li>
                <li><Link href="/servicios#economico">Penal Económico</Link></li>
                <li><Link href="/servicios#urgencias">Urgencias Penales</Link></li>
                <li><Link href="https://www.estafasvirtualesrosario.com" target="_blank" rel="noopener noreferrer">Estafas Virtuales ↗</Link></li>
              </ul>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title">Contacto</h4>
              <ul className="footer__contact">
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.9a16 16 0 006.29 6.29l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                  <a href="tel:+5493412277045">+54 9 341 227-7045</a>
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <a href="mailto:contacto@estudiojuridicopenal.com.ar">contacto@estudiojuridicopenal.com.ar</a>
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span>Rosario, Santa Fe, Argentina</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <div className="footer__bottom-inner">
            <p>© {new Date().getFullYear()} Gómez Del Toro &amp; Asociados · Estudio Jurídico Penal. Todos los derechos reservados.</p>
            <p className="footer__disclaimer">El contenido de este sitio tiene carácter informativo y no constituye asesoramiento legal.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
