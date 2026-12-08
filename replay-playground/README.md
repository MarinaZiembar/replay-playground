# re*play* — Playground de HTML y CSS

Replay es un playground para aprender HTML y CSS jugando: escribís código y ves el resultado al instante, acompañada por **Aster**, la mascota asterisco.

🔗 https://replay-playground.vercel.app

## Qué tiene

- Editores de HTML y CSS con números de línea y vista previa en vivo (iframe aislado con `sandbox`).
- El código se guarda en el navegador y se puede descargar como `.html`.
- Cargar ejemplo, limpiar y deshacer.
- Guías de programación y preguntas frecuentes.
- Español e inglés.
- Aster reacciona a lo que hacés: saluda, camina mientras escribís, se sorprende si limpiás todo y se duerme si lo dejás solo.

## Accesibilidad

- Modales con `<dialog>` nativo: foco atrapado, cierre con Esc y retorno del foco.
- En los editores, Tab indenta; Esc y luego Tab (o Shift + Tab) sale del editor.
- Link para saltar al editor, foco visible, etiquetas en todos los controles y `lang` actualizado al cambiar de idioma.
- Botón para pausar animaciones y respeto de `prefers-reduced-motion`.
- Contrastes AA en toda la paleta.

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm run build    # genera /build
npm run preview  # sirve el build
```

Stack: React 19 + Vite. Sin dependencias de UI: CSS Modules y una paleta propia.
La tipografía es DM Sans (OFL), servida desde `/public/fonts`.

Hecho con amor por [Mar!na](https://marina-ziembar.vercel.app).
