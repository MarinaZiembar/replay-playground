
/**
 * Guías: los íconos y colores se comparten entre idiomas,
 * el texto se resuelve en cada paquete de idioma.
 */
export const GUIDES = [
  { id: 'intro', glyph: '{ }', color: 'blue', file: null },
  { id: 'design', glyph: '✦', color: 'pink', file: null },
  { id: 'html', glyph: '</>', color: 'orange', file: '/guias/replay-guia-html.pdf', size: '544 KB' },
  { id: 'css', glyph: '#', color: 'green', file: '/guias/replay-guia-css.pdf', size: '680 KB' },
  { id: 'jobs', glyph: '↑', color: 'yellow', file: null },
];

export const translations = {
  es: {
    meta: {
      title: 'Replay · Playground de HTML y CSS',
    },
    a11y: {
      skipToEditor: 'Saltar al editor',
      newTab: '(se abre en una pestaña nueva)',
      languageGroup: 'Idioma',
      close: 'Cerrar',
      motionOn: 'Pausar animaciones',
      motionOff: 'Reanudar animaciones',
      mainNav: 'Principal',
    },
    header: {
      tagline: 'Playground de HTML & CSS',
      guides: 'Guías',
      help: 'Ayuda',
    },
    toolbar: {
      label: 'Acciones del código',
      example: 'Cargar ejemplo',
      clear: 'Limpiar',
      download: 'Descargar .html',
      undo: 'Deshacer',
    },
    mascot: {
      name: 'Aster',
      hello: '¡Hola! Soy Aster. Editá el código y mirá cómo cambia la vista previa.',
      typing: '¡Eso! Cada cambio aparece al instante en la vista previa.',
      sleepy: 'Zzz… ¿seguimos jugando?',
      example: 'Te dejé un ejemplo para que lo desarmes.',
      cleared: '¡Hoja en blanco! ¿Te equivocaste? Podés deshacerlo.',
      downloaded: '¡Listo! Descargaste tu página como archivo .html.',
      empty: 'Todo vacío por acá. Empezá con un <h1> o cargá el ejemplo.',
      poke: ['¡Ey, me hacés cosquillas!', '¿Sabías que * en CSS selecciona todo?', '¡Wiii!'],
    },
    editor: {
      html: 'HTML',
      css: 'CSS',
      htmlPlaceholder: 'Escribí tu HTML acá…',
      cssPlaceholder: 'Escribí tu CSS acá…',
      hint: 'Tab: indentar · Esc y luego Tab: salir del editor',
      preview: 'Vista previa',
      previewTitle: 'Vista previa de tu código',
      lines: (n) => (n === 1 ? '1 línea' : `${n} líneas`),
    },
    guides: {
      title: 'Guías de programación',
      subtitle: 'Descargá las guías en PDF: contenido teórico creado especialmente para quienes recién empiezan.',
      soon: 'Próximamente',
      download: 'Descargar PDF',
      fileInfo: (size) => `PDF, ${size}`,
      items: {
        intro: 'Introducción a la programación',
        design: 'Diseño web básico',
        html: 'HTML',
        css: 'CSS',
        jobs: 'Trabajar en programación',
      },
    },
    help: {
      title: 'Preguntas frecuentes',
      items: [
        {
          q: '¿Qué es un playground?',
          a: 'Es como un editor de código muy simple para practicar HTML y CSS jugando. Es visual y muy útil para aprender los conceptos básicos.',
        },
        {
          q: '¿Cómo se usa?',
          a: 'Donde dice HTML, escribís HTML. Donde dice CSS, escribís CSS. En la vista previa ves el resultado mientras escribís. ¡Así de fácil!',
        },
        {
          q: '¿Se guarda lo que escribo?',
          a: 'Sí. Tu código se guarda en este navegador, así que si cerrás la pestaña lo vas a encontrar cuando vuelvas. También podés descargarlo como archivo .html.',
        },
        {
          q: '¿Puedo usar el teclado?',
          a: 'Claro. Dentro del editor, Tab agrega una sangría. Para salir del editor con el teclado, apretá Esc y después Tab, o usá Shift + Tab.',
        },
        {
          q: 'Hay cosas que no me acuerdo. ¿Por dónde empiezo?',
          a: '¡No pasa nada! Si necesitás apoyo teórico, revisá las guías disponibles en el menú.',
        },
      ],
    },
    footer: {
      madeBy: 'Hecho con amor por',
      rights: 'Todos los derechos reservados.',
      social: 'Redes de Marina',
    },
  },

  en: {
    meta: {
      title: 'Replay · HTML & CSS Playground',
    },
    a11y: {
      skipToEditor: 'Skip to editor',
      newTab: '(opens in a new tab)',
      languageGroup: 'Language',
      close: 'Close',
      motionOn: 'Pause animations',
      motionOff: 'Resume animations',
      mainNav: 'Main',
    },
    header: {
      tagline: 'HTML & CSS Playground',
      guides: 'Guides',
      help: 'Help',
    },
    toolbar: {
      label: 'Code actions',
      example: 'Load example',
      clear: 'Clear',
      download: 'Download .html',
      undo: 'Undo',
    },
    mascot: {
      name: 'Aster',
      hello: "Hi! I'm Aster. Edit the code and watch the preview change.",
      typing: 'Nice! Every change shows up in the preview right away.',
      sleepy: 'Zzz… shall we keep playing?',
      example: 'I left you an example to take apart.',
      cleared: 'Blank page! Made a mistake? You can undo it.',
      downloaded: 'Done! Your page was downloaded as an .html file.',
      empty: "It's empty in here. Start with an <h1> or load the example.",
      poke: ["Hey, that tickles!", 'Did you know * in CSS selects everything?', 'Wheee!'],
    },
    editor: {
      html: 'HTML',
      css: 'CSS',
      htmlPlaceholder: 'Write your HTML here…',
      cssPlaceholder: 'Write your CSS here…',
      hint: 'Tab: indent · Esc then Tab: leave the editor',
      preview: 'Preview',
      previewTitle: 'Preview of your code',
      lines: (n) => (n === 1 ? '1 line' : `${n} lines`),
    },
    guides: {
      title: 'Programming guides',
      subtitle:
        'Download the guides as PDFs: all the theory you need to learn the basics, made for people who are just starting to code. For now, guides are only available in Spanish.',
      soon: 'Coming soon',
      download: 'Download PDF',
      fileInfo: (size) => `PDF in Spanish, ${size}`,
      items: {
        intro: 'Programming 101',
        design: 'Web design 101',
        html: 'HTML',
        css: 'CSS',
        jobs: 'Getting a job in web development',
      },
    },
    help: {
      title: 'FAQ',
      items: [
        {
          q: "What's a playground?",
          a: "It's like a very simple code editor to practice HTML and CSS by playing. It's visual and really useful to learn the basics.",
        },
        {
          q: 'How do I use it?',
          a: 'Write HTML under HTML and CSS under CSS. The preview shows the result while you type. That’s it!',
        },
        {
          q: 'Is my code saved?',
          a: "Yes. Your code is saved in this browser, so it'll be here when you come back. You can also download it as an .html file.",
        },
        {
          q: 'Can I use the keyboard?',
          a: 'Sure. Inside the editor, Tab adds an indent. To leave the editor with the keyboard, press Esc and then Tab, or use Shift + Tab.',
        },
        {
          q: "I'm struggling with some concepts. What should I do?",
          a: "Don't worry! If you need some theory to back you up, check the guides in the menu.",
        },
      ],
    },
    footer: {
      madeBy: 'Made with love by',
      rights: 'All rights reserved.',
      social: "Marina's profiles",
    },
  },
};

export const SOCIAL = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/MarinaZiembar' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/marina-ziembar/' },
];
