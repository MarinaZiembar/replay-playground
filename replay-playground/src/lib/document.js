/** Arma un documento HTML completo a partir del HTML y CSS del usuario. */
export function buildDocument({ html, css, lang = 'es', title = 'Replay' }) {
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
${css}
</style>
</head>
<body>
${html}
</body>
</html>`;
}

export function downloadFile(filename, contents, type = 'text/html') {
  const blob = new Blob([contents], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const EXAMPLE_TEXT = {
  es: { title: '¡Hola, mundo!', body: 'Cambiá este texto, los colores o los bordes y mirá qué pasa.', button: 'Soy un botón' },
  en: { title: 'Hello, world!', body: 'Change this text, the colors or the borders and see what happens.', button: "I'm a button" },
};

export function getExample(lang = 'es') {
  const text = EXAMPLE_TEXT[lang] ?? EXAMPLE_TEXT.es;
  return {
  html: `<main class="card">
  <span class="sticker">*</span>
  <h1>${text.title}</h1>
  <p>${text.body}</p>
  <a href="#" class="boton">${text.button}</a>
</main>`,
  css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #F6F3EA;
  font-family: system-ui, sans-serif;
}

.card {
  max-width: 280px;
  padding: 32px;
  border-radius: 24px;
  background: #F5D66E;
  color: #272B38;
  text-align: center;
}

.sticker {
  display: inline-grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #272B38;
  color: #F6F3EA;
  font-size: 40px;
}

.boton {
  display: inline-block;
  margin-top: 8px;
  padding: 10px 20px;
  border-radius: 999px;
  background: #DE6F92;
  color: #272B38;
  font-weight: bold;
  text-decoration: none;
}`,
  };
}
