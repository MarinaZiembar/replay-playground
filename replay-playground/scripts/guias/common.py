import html, math, os, re

HERE = os.path.dirname(os.path.abspath(__file__))

FONT = os.path.join(HERE, '..', '..', 'public', 'fonts') + '/'
INK = '#1d1d1f'; PAPER = '#fbfaf6'

def esc(s): return html.escape(s, quote=False)

def highlight(code, lang):
    out = esc(code)
    # comentarios
    out = re.sub(r'(&lt;!--.*?--&gt;|/\*.*?\*/)', r'<span class="c">\1</span>', out, flags=re.S)
    parts = re.split(r'(<span class="c">.*?</span>)', out, flags=re.S)
    res = []
    for p in parts:
        if p.startswith('<span class="c">'):
            res.append(p); continue
        p = re.sub(r'(&quot;|")(.*?)(\1)', r'<span class="s">"\2"</span>', p)
        p = re.sub(r'(&lt;/?)([a-zA-Z!][\w-]*)', r'\1<span class="t">\2</span>', p)
        if lang == 'css':
            p = re.sub(r'(^|[\s{;])([a-z-]+(?:/[a-z-]+)?)(\s*:)(?!//)', r'\1<span class="p">\2</span>\3', p, flags=re.M)
            p = re.sub(r'(^|\n)([.#@]?[\w-][\w\s.#:()-]*?)(\s*\{)', r'\1<span class="sel">\2</span>\3', p)
        res.append(p)
    return ''.join(res)

def code(src, lang='html'):
    src = src.strip('\n').replace('\t', '  ')
    return f'<pre class="code" data-lang="{lang.upper()}"><code>{highlight(src, lang)}</code></pre>'

def asterisk(color, size=40, extra=''):
    lines = ''.join(f'<line x1="0" y1="0" x2="{36*math.cos(math.radians(a)):.2f}" y2="{36*math.sin(math.radians(a)):.2f}"/>' for a in [-90,-18,54,126,198])
    return f'<svg class="ast" viewBox="-50 -50 100 100" width="{size}" height="{size}" style="stroke:{color}{extra}" aria-hidden="true">{lines}</svg>'

def mascot(size=220, mood='happy'):
    arms = ''.join(f'<line x1="60" y1="50" x2="{60+35*math.cos(math.radians(a)):.2f}" y2="{50+35*math.sin(math.radians(a)):.2f}" stroke="{INK}" stroke-width="23" stroke-linecap="round"/>' for a in [-90,-18,54,126,198])
    if mood == 'happy':
        eyes = f'<path d="M44 50 Q50 42 56 50 M64 50 Q70 42 76 50" fill="none" stroke="{PAPER}" stroke-width="3.4" stroke-linecap="round"/>'
    else:
        eyes = ''.join(f'<circle cx="{x}" cy="48" r="6.5" fill="#fff"/><circle cx="{x+1.8}" cy="49.5" r="3" fill="{INK}"/>' for x in (50,70))
    legs = f'<path d="M54 74 C46 84 60 88 52 98 L46 101 M66 74 C74 84 60 88 68 98 L74 101" fill="none" stroke="{INK}" stroke-width="4.5" stroke-linecap="round"/>'
    return f'<svg viewBox="0 0 120 110" width="{size}" height="{size*110/120:.0f}" role="img" aria-label="Aster, la mascota de Replay">{legs}{arms}<circle cx="60" cy="50" r="17" fill="{INK}"/>{eyes}</svg>'

CSS = f'''
@font-face{{font-family:DM;src:url('file://{FONT}dm-sans.woff');font-weight:100 1000}}
@font-face{{font-family:DM;src:url('file://{FONT}dm-sans-italic.woff');font-weight:100 1000;font-style:italic}}
@page{{size:A4;margin:16mm 15mm 18mm;@bottom-left{{font:600 7.5pt DM,sans-serif;color:#77777c}}@bottom-right{{content:counter(page) ' / ' counter(pages);font:600 7.5pt DM,sans-serif;color:#77777c}}}}
@page cover{{margin:0;@bottom-left{{content:none}}@bottom-right{{content:none}}}}
*{{box-sizing:border-box}}
.ast line{{stroke-width:19;stroke-linecap:round}}
html{{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
body{{margin:0;font-family:DM,sans-serif;color:{INK};font-size:10.6pt;line-height:1.55;background:#fff}}
:root{{--sky:#5da4de;--sky-l:#8fc2ec;--yellow:#f6c544;--yellow-l:#fad97a;--orange:#f07a3a;--red:#e8553b;--red-l:#f08a74;--blue:#3550b5;--green:#3e9b5a;--pink:#eba4d4;--soft:#4a4a50}}
.cover{{page:cover;position:relative;height:297mm;width:210mm;overflow:hidden;background:var(--accent);padding:28mm 22mm;display:flex;flex-direction:column;break-after:page}}
.cover .ast{{position:absolute}}
.cover .brand{{font-size:20pt;letter-spacing:-.03em;position:relative}}
.brand .re{{font-weight:300}} .brand .pl{{font-weight:800}}
.cover .kicker{{position:relative;margin-top:30mm;display:inline-block;align-self:flex-start;background:{INK};color:{PAPER};font-weight:700;font-size:10pt;letter-spacing:.14em;text-transform:uppercase;padding:2.2mm 5mm;border-radius:99px}}
.cover h1{{position:relative;margin:6mm 0 0;font-size:110pt;line-height:.85;letter-spacing:-.05em;font-weight:800}}
.cover .lead{{position:relative;margin-top:10mm;max-width:118mm;background:{PAPER};border-radius:7mm;padding:7mm 8mm;font-size:12.5pt;line-height:1.5}}
.cover .mascot{{position:absolute;right:16mm;bottom:30mm;width:92mm;height:92mm;border-radius:50%;background:var(--disc);display:grid;place-items:center}}
.cover .mascot svg{{margin-top:10mm}}
.cover .foot{{position:absolute;left:22mm;bottom:18mm;font-weight:600}}
h2.sec{{font-size:22pt;line-height:1.1;letter-spacing:-.02em;margin:0 0 3mm;display:flex;align-items:center;gap:4mm;break-after:avoid}}
h2.sec .num{{flex:none;display:grid;place-items:center;width:11mm;height:11mm;border-radius:50%;background:var(--accent);font-size:12pt;font-weight:800}}
section.s{{margin:0 0 9mm}}
.head{{break-inside:avoid;break-after:avoid}}
.lead2,.grid,.card,.solo{{orphans:3;widows:3}}
section.s.newpage{{break-before:page}}
.lead2{{font-size:11.2pt;color:var(--soft);margin:0 0 5mm;max-width:165mm;break-after:avoid}}
.grid{{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-bottom:5mm}}
.grid.three{{grid-template-columns:1fr 1fr 1fr}}
.card{{background:#f6f3ec;border-radius:5mm;padding:5mm;break-inside:avoid}}
.card h3,.solo h3{{margin:0 0 1.5mm;font-size:12.5pt;line-height:1.25;display:flex;gap:2.5mm;align-items:center}}
.card h3 .ast,.solo h3 .ast{{flex:none}}
.card p,.solo p{{margin:0 0 3mm}}
.solo{{break-inside:avoid;margin-bottom:5mm}}
.code{{margin:0;background:{INK};color:{PAPER};border-radius:3.5mm;padding:4.5mm 4.5mm 4mm;font:9pt/1.6 'DejaVu Sans Mono',monospace;white-space:pre-wrap;word-break:break-word;position:relative;break-inside:avoid}}
.code::before{{content:attr(data-lang);position:absolute;top:2.4mm;right:3mm;font:700 6.5pt DM,sans-serif;letter-spacing:.12em;color:#a9a9ae}}
.code .c{{color:#a9a9ae}} .code .s{{color:var(--yellow)}} .code .t{{color:#f6a073}} .code .p{{color:var(--pink)}} .code .sel{{color:var(--sky-l)}}
.callout{{display:flex;gap:4mm;align-items:flex-start;background:var(--accent-l);border-radius:5mm;padding:4.5mm 5.5mm;margin:0 0 5mm;break-inside:avoid}}
.callout .ast{{flex:none;margin-top:.5mm}}
.callout p{{margin:0}}
.soon{{display:inline-block;background:{INK};color:{PAPER};font-weight:700;font-size:8pt;letter-spacing:.12em;text-transform:uppercase;padding:1.4mm 3.5mm;border-radius:99px}}
ul.checks{{list-style:none;margin:0;padding:0}}
ul.checks li{{position:relative;padding-left:6mm;margin-bottom:1.6mm}}
ul.checks li::before{{content:'';position:absolute;left:0;top:1.9mm;width:2.6mm;height:2.6mm;border-radius:50%;background:var(--accent)}}
a{{color:{INK};text-decoration-color:var(--accent);text-decoration-thickness:.6mm;text-underline-offset:.8mm}}
.toc{{list-style:none;padding:0;margin:6mm 0 0;columns:2;column-gap:8mm}}
.toc li{{break-inside:avoid;margin-bottom:3mm}}
.toc a{{display:flex;gap:3.5mm;align-items:center;text-decoration:none;font-weight:600;font-size:12pt;background:#f6f3ec;border-radius:99px;padding:2.4mm 4mm 2.4mm 2.4mm}}
.toc .n{{flex:none;display:grid;place-items:center;width:8.5mm;height:8.5mm;border-radius:50%;background:var(--accent);font-weight:800;font-size:9.5pt}}
.links{{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:2.5mm 5mm}}
.links li{{background:#f6f3ec;border-radius:3.5mm;padding:2.8mm 4mm;break-inside:avoid}}
.links b{{display:block;font-size:10.4pt}}
.links span{{font-size:8.6pt;color:var(--soft);word-break:break-all}}
.page-title{{font-size:30pt;letter-spacing:-.03em;margin:0 0 2mm}}
.end{{break-inside:avoid;margin-top:10mm;background:var(--yellow);border-radius:7mm;padding:8mm;display:flex;gap:7mm;align-items:center}}
.end p{{margin:0 0 2mm}}
.sub-guide{{break-before:page;background:var(--accent);border-radius:7mm;padding:8mm 9mm;margin-bottom:7mm;position:relative;overflow:hidden}}
.sub-guide .kick{{font-size:8.5pt;font-weight:800;letter-spacing:.14em;text-transform:uppercase}}
.sub-guide h2{{margin:1mm 0 2mm;font-size:30pt;letter-spacing:-.03em;line-height:1}}
.sub-guide p{{margin:0;max-width:140mm;font-size:11.2pt}}
'''

def page(title, accent, accent_l, disc, body):
    return f'''<!doctype html><html lang="es"><head><meta charset="utf-8"><title>{title}</title>
<meta name="author" content="Marina Ziembar"><meta name="description" content="{title} — guía para principiantes de Replay">
<style>{CSS}@page{{@bottom-left{{content:'replay  ·  {title.split(' · ')[0]}'}}}}:root{{--accent:{accent};--accent-l:{accent_l};--disc:{disc}}}</style></head><body>{body}</body></html>'''

def cover(kicker, title, lead, accent_light):
    stars = [(10,4,110,0),(150,22,80,20),(160,118,150,12),(-8,180,170,-10),(98,255,90,30),(84,104,44,0),(178,232,70,-20)]
    s = ''.join(asterisk(accent_light, sz, f';left:{x}mm;top:{y}mm;transform:rotate({r}deg)') for x,y,sz,r in stars)
    return f'''<section class="cover">{s}
<div class="brand"><span class="re">re</span><span class="pl">play</span></div>
<span class="kicker">{kicker}</span>
<h1>{title}</h1>
<p class="lead">{lead}</p>
<div class="mascot">{mascot(250)}</div>
<p class="foot">Hecho con amor por Mar!na · replay-playground.vercel.app</p>
</section>'''

def toc(items):
    lis = ''.join(f'<li><a href="#{a}"><span class="n">{i+1}</span>{esc(t)}</a></li>' for i,(a,t) in enumerate(items))
    return f'<h2 class="page-title">Índice</h2><p class="lead2">Usá esta guía junto con el playground de Replay: leé un tema, probalo en el editor y mirá qué pasa.</p><ol class="toc">{lis}</ol>'

def sec(anchor, n, title, inner, lead=None, newpage=True):
    l = f'<p class="lead2">{lead}</p>' if lead else ''
    return f'<section class="s{" newpage" if newpage else ""}" id="{anchor}"><div class="head"><h2 class="sec"><span class="num">{n}</span>{title}</h2>{l}</div>{inner}</section>'

def card(title, text='', codeblock='', star='var(--accent)'):
    t = f'<p>{text}</p>' if text else ''
    return f'<div class="card"><h3>{asterisk(star,15)}{title}</h3>{t}{codeblock}</div>'

def grid(*cards, three=False):
    return f'<div class="grid{" three" if three else ""}">{"".join(cards)}</div>'

def callout(text, color=INK):
    return f'<div class="callout">{asterisk(color,18)}<p>{text}</p></div>'

def links(items):
    return '<ul class="links">' + ''.join(f'<li><a href="{u}"><b>{esc(n)}</b><span>{esc(u.replace("https://",""))}</span></a></li>' for n,u in items) + '</ul>'

def ending(guide):
    return f'''<div class="end"><div>{mascot(110,'curious')}</div><div><p style="font-size:14pt;font-weight:800">¿Qué te pareció la guía de {guide}?</p>
<p>Contame qué te sirvió y qué le agregarías completando <a href="https://forms.gle/REkWSi4AG4aYAGYv6">esta encuesta</a>.</p>
<p style="margin:0">Y no te olvides de practicar todo en <a href="https://replay-playground.vercel.app/">replay-playground.vercel.app</a>.</p></div></div>'''
