/*
 * Simple EN/ES switcher.
 * - English is the default (text written in the HTML).
 * - Spanish is applied on page load by replacing exact text matches from the dictionary below.
 * - Language is stored in localStorage ("rocco_lang"); the gear panel (main.js) toggles it and reloads.
 * To translate a new string: add  "English text": "Texto en español"  to ES.
 * Project names and credits are intentionally NOT translated.
 */
(function () {
  var KEY = 'rocco_lang';
  var DARK_KEY = 'rocco_dark';
  var root = document.documentElement;

  // keep dark mode between pages / reloads
  try { if (localStorage.getItem(DARK_KEY) === '1') root.classList.add('liko-dark-active'); } catch (e) {}

  var lang = 'en';
  try { lang = localStorage.getItem(KEY) === 'es' ? 'es' : 'en'; } catch (e) {}

  var ES = {
    // menu / footer
    'Home': 'Inicio',
    'Portfolio': 'Portafolio',
    'Contact': 'Contacto',
    'About': 'Acerca de',
    'Menu': 'Menú',
    'close': 'cerrar',
    'Loading ...': 'Cargando ...',
    'Hello!': '¡Hola!',
    "I'm Rocco, a cinematographer and AMC member based in Mexico City. I tell stories through light, for brands, series and films.":
      'Soy Rocco, cinefotógrafo y miembro de la AMC con base en la Ciudad de México. Cuento historias con la luz, para marcas, series y películas.',
    'Information': 'Información',
    'Follow Me': 'Sígueme',
    'Follow me': 'Sígueme',
    'Sitemap': 'Mapa del sitio',
    'Office': 'Oficina',
    'Have a project in mind?': '¿Tienes un proyecto en mente?',
    'Drop me a line.': 'Escríbeme.',
    'All rights reserved — 2027 ©': 'Todos los derechos reservados — 2027 ©',
    'E: info@roccorodriguez.tv': 'C: info@roccorodriguez.tv',
    'Email:': 'Correo:',
    // project pages
    'Prev': 'Anterior',
    'Next': 'Siguiente',
    'Watch': 'Ver',
    'Director': 'Director',
    'Gear': 'Equipo',
    'Production Company': 'Productora',
    // home pages
    'Narrative': 'Narrativa',
    'Commercials': 'Comerciales',
    'Commercial': 'Comercial',
    'View Work →': 'Ver trabajo →',
    'Watch Reel': 'Ver reel',
    'Two worlds, one eye': 'Dos mundos, una mirada',
    'Showreel': 'Reel',
    'Serie': 'Serie',
    'Movie': 'Película',
    // portfolio
    'Projects': 'Proyectos',
    'SHOW ALL': 'VER TODO',
    'COMMERCIALS': 'COMERCIALES',
    'NARRATIVE': 'NARRATIVA',
    'STILL': 'FOTOGRAFÍA',
    'PERSONAL': 'PERSONAL',
    // contact
    'Get in touch': 'Ponte en contacto',
    'Send a Message': 'Envía un mensaje',
    'Contact Us': 'Contáctame',
    'Name': 'Nombre',
    'Email': 'Correo',
    'Message': 'Mensaje',
    'Send Message': 'Enviar mensaje',
    // settings panel (built in main.js)
    'Settings': 'Ajustes',
    'Dark': 'Oscuro',
    'Light': 'Claro'
  };

  var PLACEHOLDERS = {
    'Your Name': 'Tu nombre',
    'Your@email.com': 'tu@correo.com',
    'Tell Us About Your Project': 'Cuéntame sobre tu proyecto',
    'Enter your email...': 'Escribe tu correo...'
  };

  function norm(t) { return t.replace(/\s+/g, ' ').trim(); }

  function translateNodes() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === 'SCRIPT' || p === 'STYLE' || p === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var node, list = [];
    while ((node = walker.nextNode())) list.push(node);
    list.forEach(function (n) {
      var key = norm(n.nodeValue);
      if (Object.prototype.hasOwnProperty.call(ES, key)) {
        n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), ES[key]);
      }
    });
    document.querySelectorAll('[placeholder]').forEach(function (el) {
      var p = el.getAttribute('placeholder');
      if (PLACEHOLDERS[p]) el.setAttribute('placeholder', PLACEHOLDERS[p]);
    });
  }

  window.roccoI18n = {
    lang: lang,
    t: function (s) { return lang === 'es' && ES[s] ? ES[s] : s; },
    set: function (l) {
      try { localStorage.setItem(KEY, l === 'es' ? 'es' : 'en'); } catch (e) {}
      location.reload();
    }
  };

  if (lang === 'es') {
    root.setAttribute('lang', 'es');
    // script is loaded at the end of <body>, right before main.js, so the DOM is already parsed
    // and text is translated BEFORE main.js splits titles into animated characters.
    translateNodes();
  }
})();
