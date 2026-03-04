# Estudio Jurídico Penal — Gómez Del Toro

Sitio web profesional para el Estudio Jurídico Penal del Dr. Alejandro Gómez Del Toro.  
Construido con **Next.js 14** · Pages Router · CSS Modules.

---

## Estructura del Proyecto

```
estudio-penal/
├── pages/
│   ├── _app.js              # Entry point (importa globals.css)
│   ├── index.js             # Inicio — Hero, Estadísticas, Áreas, Equipo, FAQ, CTA
│   ├── servicios.js         # 8 servicios detallados
│   ├── areas-de-practica.js # Todas las áreas del derecho penal
│   ├── el-estudio.js        # Historia, equipo, valores
│   └── contacto.js          # Formulario + info de contacto
├── components/
│   ├── Layout.js            # Wrapper con Head, Navbar, Footer
│   ├── Layout.module.css
│   ├── Navbar.js            # Navegación fija con scroll effect
│   ├── Navbar.module.css
│   ├── Footer.js
│   └── Footer.module.css
├── styles/
│   ├── globals.css          # Tokens, tipografía, utilidades
│   ├── Home.module.css
│   ├── Servicios.module.css
│   ├── Areas.module.css
│   ├── ElEstudio.module.css
│   └── Contacto.module.css
├── package.json
└── next.config.js
```

---

## Instalación y arranque

### Requisitos
- Node.js 18+ 
- npm o yarn

### Pasos

```bash
# 1. Entrar al directorio
cd estudio-penal

# 2. Instalar dependencias
npm install

# 3. Modo desarrollo
npm run dev
# → Abre http://localhost:3000

# 4. Build de producción
npm run build
npm start
```

---

## Personalización

### Datos de contacto
Buscar en todos los archivos:  
`+5493412277045` → reemplazar si cambia el número  
`contacto@estudiojuridicopenal.com.ar` → reemplazar el email

### Colores (styles/globals.css)
```css
--gold:       #C9A84C   /* Dorado principal */
--gold-light: #E8C97A   /* Dorado hover */
--noir:       #0A0A0A   /* Fondo negro */
```

### Fuentes
Cormorant Garamond (display) + Jost (body) — cargadas desde Google Fonts.

---

## Diseño

- **Estética:** Negro y dorado, editorial, luxury legal
- **Tipografía:** Cormorant Garamond (títulos) + Jost (cuerpo)
- **Animaciones:** Scroll reveal con IntersectionObserver, accordion FAQ
- **Responsive:** Mobile-first con breakpoints en 480/640/768/900/1024px
- **Performance:** CSS Modules (zero-runtime), fuentes preconectadas

---

## Páginas

| Ruta                  | Contenido                                          |
|-----------------------|----------------------------------------------------|
| `/`                   | Hero, stats, introducción, áreas, equipo, FAQ, CTA |
| `/servicios`          | 8 servicios legales detallados                     |
| `/areas-de-practica`  | Todas las áreas del CP + leyes especiales          |
| `/el-estudio`         | Historia, Dr. Gómez Del Toro, Dr. Lanzotti, valores|
| `/contacto`           | Formulario WhatsApp + información de contacto      |

---

## Deploy

Recomendado: **Vercel** (soporte nativo Next.js, plan gratuito disponible)

```bash
npm install -g vercel
vercel
```

O también funciona en: Netlify, Railway, VPS con PM2.
