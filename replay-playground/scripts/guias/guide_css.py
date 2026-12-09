from common import *
ACC='#eba4d4'; ACC_L='#f8dcef'; FX='#3e9b5a'
S=[]
S.append(sec('sintaxis',1,'¿Cómo se escribe?', code('''selector {
	propiedad: valor;
}

/* Ejemplo */
h1 {
	color: blue;
}''','css'), lead='Usá el diccionario de propiedades <a href="https://cssreference.io/">cssreference.io</a> junto con esta guía para mejores resultados.'))
S.append(sec('aplicar',2,'Cómo aplicar CSS al HTML', grid(
  card('Vinculando un archivo .css','Vinculamos un archivo externo con <b>extensión .css</b> usando la etiqueta <b>&lt;link&gt;</b>.', code('''<head>
	...
	<link rel="stylesheet" href="ruta-del-archivo.css">
	...
</head>''')),
  card('Con la etiqueta &lt;style&gt;','Abrimos una etiqueta <b>&lt;style&gt;</b> en el <b>&lt;head&gt;</b> del archivo y escribimos el CSS ahí.', code('''<head>
	...
	<style>
		/* Reglas CSS */
	</style>
	...
</head>''')),
  card('Aplicando en línea','Usamos el <b>atributo style</b> dentro de la etiqueta a la que le queremos dar estilo. <b>No recomendado.</b>', code('''<h1 style="reglas de css">
	Hola mundo!
</h1>''')), three=True), newpage=False))
S.append(sec('selectores',3,'Tipos de selectores', grid(
  card('De etiqueta','Seleccionan elementos <b>por el nombre de su etiqueta</b>. Se escriben <b>tal cual la etiqueta</b>.', code('''/* HTML */
<h1>Hola mundo!</h1>

/* CSS */
h1 {
	color: blue;
}''','css')),
  card('De clase','Seleccionan elementos por su <b>atributo class</b>. Se escriben con <b>un punto (.) + el valor</b>.', code('''/* HTML */
<h1 class="title">Hola mundo!</h1>

/* CSS */
.title {
	color: blue;
}''','css')),
  card('De ID','Seleccionan elementos por su <b>atributo id</b>. Se escriben con <b>un # + el valor</b>.', code('''/* HTML */
<h1 id="title">Hola mundo!</h1>

/* CSS */
#title {
	color: blue;
}''','css')), three=True)))
S.append(sec('valores',4,'Tipos de valores', grid(
  card('Valores de texto','<ul class="checks"><li>Se escriben en minúscula.</li><li>Si la propiedad acepta varios valores, se separan con un espacio.</li><li>Si acepta un solo valor pero tiene varias palabras, se separan con un guion (-).</li></ul>'),
  card('Valores numéricos','<ul class="checks"><li>Si la propiedad acepta varios valores, se separan con un espacio.</li><li>Según la propiedad, pueden aceptar una o más unidades de medida específicas.</li></ul>')),
  lead='Todas las propiedades de CSS reciben un <b>valor o un conjunto de valores</b>. Esos valores pueden ser de <b>texto o numéricos</b>, y algunos llevan <b>unidades de medida</b> específicas.', newpage=False))
S.append(sec('unidades',5,'Unidades de medida', grid(
  card('De estructuras','<ul class="checks"><li>Píxeles: 300px</li><li>Porcentaje: 30%</li><li>Viewport height: 3vh</li><li>Viewport width: 4vw</li></ul>'),
  card('De color','<ul class="checks"><li>Hexadecimal: #ffffff</li><li>RGB: rgb(255, 255, 255)</li><li>RGBA: rgba(0, 0, 0, 0.5)</li></ul>'),
  card('De tipografía','<ul class="checks"><li>Píxeles: 20px</li><li>REM: 2rem</li><li>EM: 4em</li></ul>'), three=True),
  lead='Las unidades <b>pueden cambiar según la propiedad</b>. Para saber más sobre unidades y cómo funcionan, te recomiendo <a href="https://lenguajecss.com/css/modelo-de-cajas/unidades-css/">este artículo de lenguajecss.com</a>.', newpage=False))
S.append(sec('especificidad',6,'Especificidad',
  callout('<b>Importancia, de mayor a menor:</b> 1. Estilo en línea &gt; 2. Selector de ID &gt; 3. Clases, pseudoclases y atributos &gt; 4. Elementos (etiquetas)') +
  '<div class="solo"><h3>'+asterisk('var(--accent)',15)+'Si tenemos estas 4 formas de aplicar font-size, ¿qué tamaño tendrá finalmente el h1?</h3>'+code('''/* HTML */
<h1 class="title" id="title" style="font-size: 60px;">Hola mundo!</h1>

/* CSS */
#title {
	font-size: 40px;
}

.title {
	font-size: 30px;
}

h1 {
	font-size: 20px;
}''','css')+'</div>'+callout('<b>Respuesta:</b> el h1 tendrá 60px, porque el estilo aplicado en línea es el de mayor importancia.'),
  lead='Cuando trabajamos con CSS, a veces tenemos archivos con <b>mucho contenido</b> y algunos estilos <b>se pisan entre sí</b>. Para saber qué regla se termina <b>aplicando</b>, existen las <b>reglas de especificidad</b>.', newpage=False))
S.append(sec('propiedades',7,'Propiedades clásicas', grid(
  card('Para tipografía','', code('''font-size: 20px; /* Tamaño */
color: black; /* Color */
line-height: 10px; /* Altura de línea */
font-family: sans-serif; /* Familia tipográfica */
font-weight: bold; /* Grosor */
text-decoration: none; /* Decoración (ej.: subrayado) */
text-transform: uppercase; /* Mayúsculas y minúsculas */
font-style: italic; /* Estilo (cursiva) */
text-align: center; /* Alineación */
word-break: normal; /* Cómo se cortan las palabras al final del renglón */
word-spacing: 5px; /* Espacio entre palabras */
letter-spacing: 4px; /* Espacio entre letras */''','css')),
  card('Para estructuras','', code('''display: block; /* Comportamiento del elemento */
box-shadow: 10px 10px 5px 0px #000; /* Sombra */
height: 200px; /* Altura */
width: 200px; /* Ancho */
max-width: 300px; /* Ancho máximo (también max-height) */
min-height: 500px; /* Alto mínimo (también min-width) */
overflow: scroll; /* Qué pasa cuando el contenido desborda */
opacity: 0.5; /* Opacidad */
padding: 20px; /* Espacio entre el borde y el contenido */
margin: 30px; /* Espacio exterior, entre este y otros elementos */
border: 1px solid black; /* Borde */
border-radius: 8px; /* Redondeo de las esquinas */''','css')),
  card('Para fondos','', code('''background-color: black; /* Fondo de color */
background-image: url(''); /* Fondo de imagen */
background-size: cover; /* Cómo se adapta la imagen al contenedor */
background-position: left center; /* Desde dónde se posiciona el fondo */
background-repeat: no-repeat; /* Si la imagen se repite o no */''','css')),
  card('Para posicionamiento','', code('''position: absolute; /* Tipo de posicionamiento */
top | bottom | right | left: 20px; /* Dónde se posiciona */
z-index: 4; /* Capas en el eje Z */
float: left; /* Hacia qué lado flota el elemento */''','css')),
  card('Para imágenes','', code('''object-fit: cover; /* Tipo de recorte de la imagen */
content: url(''); /* Cambia la imagen de origen */
filter: grayscale(100%); /* Filtro de color */''','css')+'<p style="margin:2mm 0 0;font-size:9pt">Más filtros en <a href="https://lenguajecss.com/css/efectos/filtros-css/">lenguajecss.com</a>.</p>'),
  card('Para efectos','', code('''transform: rotate(150deg); /* Tipo de transformación */
transition: all 0.5s ease; /* Qué cambia, cuánto dura y cómo se mueve */''','css'))),
  lead='Algunas de las <b>propiedades más usadas</b> de CSS. Los valores son <b>de ejemplo</b>: para ver <b>todos los valores</b> posibles de cada propiedad, visitá <a href="https://cssreference.io/">cssreference.io</a>.'))
S.append(sec('pseudoclases',8,'Pseudoclases','<p><span class="soon">Próximamente</span></p>',
  lead='Son un <b>conjunto de selectores</b> que se aplican a <b>elementos</b> para agregar <b>especificidad</b> o para darle estilo a ciertos <b>estados</b> del elemento (por ejemplo, cuando le pasás el mouse por encima).'))
S.append(sec('media',9,'Media queries', grid(
  card('¿Cómo funcionan?','Las media queries son <b>reglas condicionales</b>: nos permiten aplicar ciertas propiedades de CSS <b>cuando algo cambia</b> en el dispositivo desde el que se ve la web, como el ancho de la pantalla.'),
  card('¿Cómo se escriben?','', code('''/* Para reglas con valores */
@media (propiedad: valor) {
	/* Reglas CSS */
}

/* Para reglas sin valores */
@media propiedad {
	/* Reglas CSS */
}''','css'))),
  lead='Nos permiten aplicar estilos distintos según el <b>dispositivo en el que se está viendo</b> el sitio web.', newpage=False))
S.append(sec('animaciones',10,'Animaciones, transiciones y transformaciones','<p><span class="soon">Próximamente</span></p>',
  lead='Son un <b>conjunto de propiedades</b> para trabajar el <b>movimiento</b> de los elementos y hacerlos más <b>dinámicos</b>.', newpage=False))

# --- Flexbox (antes era una página aparte de Notion) ---
FB = f'''<div class="sub-guide" id="flexbox" style="--accent:{FX};color:#fff">{asterisk('#5fb87a',90,';position:absolute;right:10mm;top:-6mm;transform:rotate(14deg)')}{asterisk('#5fb87a',50,';position:absolute;right:48mm;bottom:-10mm')}
<span class="kick">Guía específica · 11</span><h2>Flexbox</h2>
<p>El Módulo de Caja Flexible, conocido como flexbox, es un <b>modelo de layout unidimensional</b>: ayuda a <b>distribuir el espacio</b> entre los elementos de una interfaz y mejora las <b>posibilidades de alineación</b>.</p></div>'''
FB += '<section class="s"><h2 class="sec" style="font-size:16pt"><span class="num" style="background:#3e9b5a;color:#fff">a</span>¿Cómo funciona?</h2><p class="lead2">Flexbox trabaja con un elemento <b>padre</b> y <b>uno o más hijos</b> adentro. Primero <b>inicializamos</b> flexbox en el padre y después vamos <b>agregando propiedades</b> para ubicar los elementos.</p>' + code('''/* HTML */
<padre>
	<hijo></hijo>
	<hijo></hijo>
</padre>

/* CSS */
padre {
	display: flex; /* Primero inicializamos flexbox */
	/* Acá van otras propiedades de flexbox para el padre */
}

hijo {
	/* Acá van propiedades de flexbox para los hijos */
}''','css') + '</section>'
FB += '<section class="s newpage"><h2 class="sec" style="font-size:16pt"><span class="num" style="background:#3e9b5a;color:#fff">b</span>Propiedades para el elemento padre</h2>' + '<div class="solo"><h3>'+asterisk(FX,15)+'Generales</h3>'+code('''display: flex; /* Inicializa flexbox */
flex-direction: row | column | row-reverse | column-reverse; /* Dirección en la que se colocan los elementos */
flex-wrap: wrap | nowrap; /* Si los elementos pueden pasar a otra línea (wrap) o se ajustan para entrar en una sola (nowrap) */''','css')+'</div>' + grid(
  card('Alineación vertical','', code('''align-items: flex-start | center | flex-end | stretch | baseline;
/* Alinea los elementos en el eje vertical cuando hay una sola línea */

align-content: flex-start | center | flex-end | space-between | space-around | space-evenly | stretch;
/* Alinea las líneas en el eje vertical cuando hay varias */''','css'), star=FX),
  card('Alineación horizontal','', code('''justify-content: flex-start | center | flex-end | space-between | space-around | space-evenly;
/* Alinea los elementos en el eje horizontal */''','css'), star=FX)) + callout('<b>Importante:</b> las propiedades de alineación cambian de sentido según <b>flex-direction</b>.<br>· Con <b>row</b>: justify-content alinea en horizontal y align-items en vertical.<br>· Con <b>column</b>: justify-content alinea en vertical y align-items en horizontal.', FX) + '</section>'
FB += '<section class="s"><h2 class="sec" style="font-size:16pt"><span class="num" style="background:#3e9b5a;color:#fff">c</span>Propiedades para el elemento hijo</h2>' + code('''order: número;
/* Define con un número (positivo o negativo) el orden en el que aparece el elemento. No usa unidades. */''','css') + '</section>'
FB += '<section class="s"><div class="head"><h2 class="sec" style="font-size:16pt"><span class="num" style="background:#3e9b5a;color:#fff">d</span>Ejemplos para jugar</h2><p class="lead2">Ejemplos en <b>CodePen</b> para que pruebes los distintos valores de flexbox y entiendas cómo funcionan.</p></div>' + links([
  ('flex-wrap','https://codepen.io/marinaziembar/pen/QWmVpPq'),('order','https://codepen.io/marinaziembar/pen/abYaJgM'),
  ('justify-content','https://codepen.io/marinaziembar/pen/poLOeLW'),('align-items','https://codepen.io/marinaziembar/pen/KKoxWxX'),
  ('justify-content + align-items','https://codepen.io/marinaziembar/pen/QWmVpJM'),('align-content','https://codepen.io/marinaziembar/pen/RwMYpdW')]) + '</section>'
FB += '<section class="s"><h2 class="sec" style="font-size:16pt"><span class="num" style="background:#3e9b5a;color:#fff">e</span>Juegos y links de flexbox</h2>' + links([
  ('Flexbox Froggy','https://flexboxfroggy.com/#es'),('CSS-Tricks: A Guide to Flexbox','https://css-tricks.com/snippets/css/a-guide-to-flexbox/'),
  ('Colección de ejemplos en CodePen','https://codepen.io/collection/VYMvMY'),('MDN: Conceptos básicos de flexbox','https://developer.mozilla.org/es/docs/Web/CSS/CSS_Flexible_Box_Layout/Basic_Concepts_of_Flexbox')]) + '</section>'
S.append(FB)

S.append(sec('grid',12,'Grid','<p><span class="soon">Próximamente</span></p>',
  lead='Es un <b>conjunto de propiedades</b> de CSS que nos permite armar la web a partir de <b>grillas estructuradas</b>.'))
S.append(sec('juegos',13,'Ejercicios y juegos', links([('CSS Diner','https://flukeout.github.io/'),('freeCodeCamp: Responsive Web Design','https://www.freecodecamp.org/learn/2022/responsive-web-design/')]), newpage=False))
S.append(sec('links',14,'Links útiles', links([
  ('CSS Reference','https://cssreference.io/'),('Replay Playground','https://replay-playground.vercel.app/'),
  ('Calculadora de especificidad','https://specificity.keegan.st/'),('Unidades CSS','https://lenguajecss.com/css/modelo-de-cajas/unidades-css/'),
  ('Generador de filtros','https://cssgenerator.org/filter-css-generator.html'),('Haikei: fondos SVG','https://app.haikei.app/'),
  ('Generador de glassmorphism','https://hype4.academy/tools/glassmorphism-generator'),('Get Waves','https://getwaves.io/'),
  ('Neumorphism','https://neumorphism.io/'),('CSS Gradient','https://cssgradient.io/'),
  ('Fancy Border Radius','https://9elements.github.io/fancy-border-radius/'),('Blobmaker','https://www.blobmaker.app/'),
  ('AOS: animaciones al hacer scroll','https://michalsnik.github.io/aos/'),('CSSmatic: box-shadow','https://www.cssmatic.com/es/box-shadow'),
  ('Material extra (Google Drive)','https://drive.google.com/file/d/1iJiZ4W-bpeq1YAyA_RKbdRKSiGD0VXUV/view'),('W3Schools: CSS','https://www.w3schools.com/css/default.asp')]) + ending('CSS'), newpage=False))

toc_items=[('sintaxis','¿Cómo se escribe?'),('aplicar','Cómo aplicar CSS al HTML'),('selectores','Tipos de selectores'),('valores','Tipos de valores'),('unidades','Unidades de medida'),('especificidad','Especificidad'),('propiedades','Propiedades clásicas'),('pseudoclases','Pseudoclases'),('media','Media queries'),('animaciones','Animaciones y transiciones'),('flexbox','Flexbox'),('grid','Grid'),('juegos','Ejercicios y juegos'),('links','Links útiles y encuesta')]
body = cover('Guía de programación','CSS','Es un <b>lenguaje de estilos</b> que nos permite <b>modificar nuestro HTML</b> para que se vea más lindo. Si el HTML es <b>el cuerpo</b> de nuestra página, el CSS es <b>la ropa</b> con la que decidimos vestirlo.','#f5c6e6') + '<main>' + toc(toc_items) + ''.join(S) + '</main>'
open(os.path.join(HERE, 'css.html'),'w').write(page('Guía de CSS · Replay',ACC,ACC_L,'#5da4de',body))
