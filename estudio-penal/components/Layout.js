import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children, title, description }) {
  const pageTitle = title
    ? `${title} | Gómez Del Toro Estudio Jurídico Penal`
    : 'Gómez Del Toro · Estudio Jurídico Penal | Rosario, Santa Fe';

  const pageDesc = description ||
    'Estudio jurídico especializado en derecho penal. Dr. Alejandro Gómez Del Toro — Rosario, Santa Fe. Fuero provincial y federal en todo el país.';

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </Head>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
