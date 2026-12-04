<p align="center">
  <img src="assets/img/logo/logo.png" alt="Rocco Rodríguez" width="220">
</p>

<h1 align="center">Roccoweb</h1>

<p align="center">
  <em>Portfolio website for Rocco Rodríguez — Director of Photography, AMC</em><br>
  <em>Sitio portafolio de Rocco Rodríguez — Director de Fotografía, AMC</em>
</p>

<p align="center">
  <a href="https://roccorodriguez.tv"><img src="https://img.shields.io/badge/live-roccorodriguez.tv-EB5939?style=for-the-badge" alt="Live site"></a>
  <img src="https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-1E1E1E?style=for-the-badge" alt="Stack">
  <img src="https://img.shields.io/badge/languages-EN%20%7C%20ES-5D5D63?style=for-the-badge" alt="Languages">
  <img src="https://img.shields.io/badge/build-none-2E7D32?style=for-the-badge" alt="No build step">
</p>

<p align="center">
  <a href="#-english">🇬🇧 English</a> &nbsp;·&nbsp; <a href="#-español">🇲🇽 Español</a>
</p>

---

# 🇬🇧 English

## Table of contents

- [About the project](#about-the-project)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Running locally](#running-locally)
- [Roadmap](#roadmap)
- [Contact](#contact)
- [Deployment](#deployment)
- [Credits](#credits)

## About the project

**Roccoweb** is the portfolio website of **Rocco Rodríguez**, a Director of Photography (DP) and member of the **AMC** (Mexican Society of Cinematographers), based in Mexico City.

The site showcases two bodies of work:

| 🎬 Narrative | 📺 Commercials |
|---|---|
| Series such as *Monarca* and *El Rey*, plus independent feature films. | Campaigns for Doritos, Volkswagen, Powerade, Bimbo, Amex, Nescafé and more. |

Every project has its own page with an embedded **Vimeo** video and technical notes about the camera and the shoot. The landing page is a **split screen** ("Narrative" / "Commercials") that sends visitors straight to the side of the work they came to see.

## Features

- 🎞️ **Split-screen entry** — one click to the Narrative or Commercials showreel.
- ▶️ **Reels & video backgrounds** — the landing page has a "Watch Reel" button on each side. The Narrative home is a slider of 12 poster cards where the active slide plays its Vimeo video muted and looping in the background.
- 🗂️ **Filterable portfolio** — all projects in one grid, filtered by category (Isotope).
- 📄 **31 project pages** — video + technical sheet for each one (19 commercial, 10 narrative, 2 personal). *Monarca S1* and *El Círculo* are placeholders until their Vimeo links and credits arrive.
- 🌐 **Bilingual (EN / ES)** — an EN / ES button in the navbar (next to the menu button) switches the language client-side with `i18n.js`.
- ✉️ **Working contact form** — messages are delivered by email through [Web3Forms](https://web3forms.com), with no server-side code and a built-in spam filter.
- 🔎 **SEO-ready** — canonical URLs, Open Graph / Twitter cards, `sitemap.xml` and `robots.txt`.
- 📊 **Analytics** — Google Analytics 4 on every page.
- ⚡ **Fast by default** — static files, Gzip compression and long-lived browser caching via `.htaccess`.
- ✨ **Motion** — scroll-driven animations and smooth scrolling with GSAP.

## Tech stack

Static site — **no build step, no framework, no database**.

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3, Bootstrap grid, custom `main.css` (base typography and colors) |
| Scripting | Vanilla JavaScript |
| Animation | GSAP (ScrollTrigger, ScrollSmoother, SplitText), Three.js / WebGL |
| Sliders & layout | Swiper, Slick, Isotope, Magnific Popup |
| Video | Vimeo embedded player |
| Icons & fonts | Font Awesome, self-hosted web fonts |
| Contact form | Web3Forms API + AJAX (`ajax-form.js`) |
| Server config | Apache `.htaccess` (compression, caching, optional HTTPS redirect) |
| Analytics | Google Analytics 4 |

## Project structure

```
Roccoweb/
├── index.html               # Home — split-screen entry (Narrative / Commercials)
├── narrative_home.html      # Narrative landing page
├── commercial_home.html     # Commercials landing page
├── roco_about-me.html       # About page
├── roco_portfolio.html      # Full portfolio with category filters
├── roco_contact.html        # Contact page
├── roco_portfolio_v*.html   # Animated portfolio variants under review (noindex, not linked from the menu)
├── Projects/                # One detail page per project (video + tech sheet)
│   ├── commercial/          #   19 commercial projects
│   ├── narrative/           #   10 narrative projects
│   └── personal/            #   2 personal projects
├── assets/
│   ├── css/                 # Stylesheets (main.css = base typography & colors)
│   ├── js/                  # GSAP, Swiper, Isotope, i18n.js, main.js, etc.
│   ├── img/                 # Photography, logo, icons
│   ├── fonts/               # Self-hosted fonts
├── _archivo_sin_usar/       # Retired files, kept for reference (not part of the live site)
├── .htaccess                # Compression, caching, HTTPS redirect (commented out)
├── robots.txt               # Crawler rules
└── sitemap.xml              # Sitemap for search engines
```

## Running locally

Since it is plain static HTML, you can open any `.html` file directly in the browser. To make paths and JavaScript behave like production, use a simple local server instead:

```bash
cd Roccoweb
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Roadmap

- [x] **Phase 0** — Navigation rewired, single contact email across the site, template leftovers removed.
- [x] **Phase 1** — Split-screen home ("Narrative" / "Commercials").
- [x] **Phase 2** — Bio text, project thumbnails, social links, EN / ES switch, SEO and analytics.
- [x] **Pre-launch cleanup** — Broken links fixed, unused files archived, public phone number removed.
- [x] **Portfolio animation study** — scroll/auto-motion variants (v2, v3, v8, v9, v10) prepared for the client to pick one.
- [ ] **Phase 3** — Final polish, performance review and launch.

## Contact

- **Email:** roccorguezr@gmail.com

## Deployment

Updates are tested locally and then published manually. There is no automated pipeline (CI/CD).

## Credits

- **Cinematography & direction:** Rocco Rodríguez, AMC
- **Design & development:** Rodrigo — [rmqz.mx](https://rmqz.mx)

---

# 🇲🇽 Español

## Tabla de contenido

- [Sobre el proyecto](#sobre-el-proyecto)
- [Características](#características)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Cómo verlo en local](#cómo-verlo-en-local)
- [Hoja de ruta](#hoja-de-ruta)
- [Contacto](#contacto)
- [Despliegue](#despliegue)
- [Créditos](#créditos)

## Sobre el proyecto

**Roccoweb** es el sitio portafolio de **Rocco Rodríguez**, Director de Fotografía (DP) y miembro de la **AMC** (Asociación Mexicana de Cinefotógrafos), con base en la Ciudad de México.

El sitio reúne dos vertientes de su trabajo:

| 🎬 Narrativo | 📺 Comercial |
|---|---|
| Series como *Monarca* y *El Rey*, además de largometrajes independientes. | Campañas para Doritos, Volkswagen, Powerade, Bimbo, Amex, Nescafé y más. |

Cada proyecto tiene su propia página con el video de **Vimeo** incrustado y notas técnicas de cámara y rodaje. La página de entrada es una **pantalla dividida** ("Narrative" / "Commercials") que lleva al visitante directo al lado del trabajo que quiere ver.

## Características

- 🎞️ **Entrada en pantalla dividida** — un clic para ir a lo Narrativo o a lo Comercial.
- ▶️ **Reels y video de fondo** — la página de entrada tiene un botón "Watch Reel" en cada lado. El home Narrativo es un slider de 12 tarjetas con pósters donde la diapositiva activa reproduce su video de Vimeo en mute y en bucle como fondo.
- 🗂️ **Portafolio filtrable** — todos los proyectos en una sola cuadrícula, filtrados por categoría (Isotope).
- 📄 **31 páginas de proyecto** — video y ficha técnica de cada uno (19 comerciales, 10 narrativos, 2 personales). *Monarca S1* y *El Círculo* son páginas provisionales hasta tener su link de Vimeo y créditos.
- 🌐 **Bilingüe (EN / ES)** — un botón EN / ES en la barra (junto al botón del menú) cambia el idioma del lado del cliente con `i18n.js`.
- ✉️ **Formulario de contacto funcional** — los mensajes llegan por correo mediante [Web3Forms](https://web3forms.com), sin código de servidor y con filtro anti-spam.
- 🔎 **Listo para SEO** — URLs canónicas, Open Graph / Twitter cards, `sitemap.xml` y `robots.txt`.
- 📊 **Analítica** — Google Analytics 4 en todas las páginas.
- ⚡ **Rápido de origen** — archivos estáticos, compresión Gzip y caché de larga duración con `.htaccess`.
- ✨ **Movimiento** — animaciones con scroll y desplazamiento suave con GSAP.

## Tecnologías

Sitio estático — **sin build, sin framework, sin base de datos**.

| Capa | Tecnología |
|---|---|
| Marcado | HTML5 |
| Estilos | CSS3, rejilla de Bootstrap, `main.css` propio (tipografía y colores base) |
| Scripts | JavaScript puro (vanilla) |
| Animación | GSAP (ScrollTrigger, ScrollSmoother, SplitText), Three.js / WebGL |
| Carruseles y layout | Swiper, Slick, Isotope, Magnific Popup |
| Video | Reproductor incrustado de Vimeo |
| Íconos y fuentes | Font Awesome, tipografías autohospedadas |
| Formulario de contacto | API de Web3Forms + AJAX (`ajax-form.js`) |
| Configuración del servidor | Apache `.htaccess` (compresión, caché, redirección HTTPS opcional) |
| Analítica | Google Analytics 4 |

## Estructura del proyecto

```
Roccoweb/
├── index.html               # Home — entrada en pantalla dividida (Narrative / Commercials)
├── narrative_home.html      # Página de inicio del lado Narrativo
├── commercial_home.html     # Página de inicio del lado Comercial
├── roco_about-me.html       # Página "About"
├── roco_portfolio.html      # Portafolio completo con filtros por categoría
├── roco_contact.html        # Página de contacto
├── roco_portfolio_v*.html   # Variantes animadas del portafolio en revisión (noindex, sin enlace en el menú)
├── Projects/                # Una página de detalle por proyecto (video + ficha técnica)
│   ├── commercial/          #   19 proyectos comerciales
│   ├── narrative/           #   10 proyectos narrativos
│   └── personal/            #   2 proyectos personales
├── assets/
│   ├── css/                 # Hojas de estilo (main.css = tipografía y colores base)
│   ├── js/                  # GSAP, Swiper, Isotope, i18n.js, main.js, etc.
│   ├── img/                 # Fotografía, logo, íconos
│   ├── fonts/               # Tipografías autohospedadas
├── _archivo_sin_usar/       # Archivos retirados, conservados como referencia (no forman parte del sitio)
├── .htaccess                # Compresión, caché, redirección HTTPS (comentada)
├── robots.txt               # Reglas para buscadores
└── sitemap.xml              # Mapa del sitio para buscadores
```

## Cómo verlo en local

Al ser HTML estático, basta con abrir cualquier archivo `.html` directo en el navegador. Para que las rutas y el JavaScript se comporten igual que en producción, es mejor levantar un servidor local sencillo:

```bash
cd Roccoweb
python3 -m http.server 8000
```

y abrir <http://localhost:8000>.

## Hoja de ruta

- [x] **Fase 0** — Navegación reconectada, un solo correo de contacto en todo el sitio, limpieza de restos de la plantilla.
- [x] **Fase 1** — Home de pantalla dividida ("Narrative" / "Commercials").
- [x] **Fase 2** — Biografía, miniaturas de proyectos, redes sociales, cambio EN / ES, SEO y analítica.
- [x] **Limpieza previa al lanzamiento** — Enlaces corregidos, archivos sin uso archivados, teléfono público eliminado.
- [x] **Estudio de animación del portafolio** — variantes con movimiento automático o por scroll (v2, v3, v8, v9, v10) para que el cliente elija una.
- [ ] **Fase 3** — Pulido final, revisión de rendimiento y publicación.

## Contacto

- **Correo:** roccorguezr@gmail.com

## Despliegue

Los cambios se prueban en local y luego se publican manualmente. No hay un flujo automatizado (CI/CD).

## Créditos

- **Fotografía y dirección:** Rocco Rodríguez, AMC
- **Diseño y desarrollo:** Rodrigo — [rmqz.mx](https://rmqz.mx)
