# Guías en PDF

Generan `public/guias/replay-guia-html.pdf` y `public/guias/replay-guia-css.pdf`
con la estética de Replay. El contenido viene de las guías que estaban en Notion.

```bash
pip install playwright && playwright install chromium
python3 guide_html.py && python3 guide_css.py && python3 render.py
```
