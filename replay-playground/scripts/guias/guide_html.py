from common import *

ACC='#f07a3a'; ACC_L='#fde0cf'
S = []
S.append(sec('tipos-escritura',1,'Tipos de etiquetas según cómo se escriben', grid(
  card('Etiquetas cerradas','Son las etiquetas que <b>sí o sí</b> necesitan su etiqueta de cierre (<code>&lt;/&gt;</code>).', code('''<!-- Ejemplo -->
<etiqueta> </etiqueta>

<!-- Etiqueta de título -->
<h1>Hola Mundo!</h1>

<!-- Etiqueta de párrafo -->
<p>Lorem ipsum dolor sit amet.</p>

<!-- Etiqueta para estructurar -->
<div></div>''')),
  card('Etiquetas abiertas','Son las etiquetas que <b>no</b> necesitan una etiqueta de cierre.', code('''<!-- Ejemplo -->
<etiqueta/>

<!-- Etiqueta de imagen -->
<img/>

<!-- Etiqueta de campo de formulario -->
<input/>

<!-- Etiqueta de salto de línea -->
<br>'''))),
  lead='Usá el diccionario de etiquetas <a href="https://htmlreference.io/">htmlreference.io</a> junto con esta guía para mejores resultados.'))
S.append(sec('tipos-comportamiento',2,'Tipos de etiquetas según su comportamiento', grid(
  card('Etiquetas de bloque','Ocupan el <b>100% de su contenedor padre</b> y, por defecto, se colocan <b>una debajo de la otra</b>.', code('''<!-- Ejemplos -->
<div></div>
<p></p>
<h2></h2>''')),
  card('Etiquetas de línea','Ocupan <b>solo el ancho de lo que contienen</b> y se colocan naturalmente <b>una al lado de la otra</b>.', code('''<!-- Ejemplos -->
<span></span>
<input/>
<a></a>''')), ), newpage=False))
S.append(sec('clasicas',3,'Etiquetas clásicas', grid(
  card('Etiquetas de título','Marcan <b>jerarquías</b> entre títulos, según lo que se quiera resaltar. Solo puede haber un <b>h1</b> por documento.', code('''<h1>Título 1!</h1>
<h2>Título 2!</h2>
<h3>Título 3!</h3>
<h4>Título 4!</h4>
<h5>Título 5!</h5>
<h6>Título 6!</h6>''')),
  card('Etiquetas de texto','Sirven para escribir texto. Siempre usamos <b>p</b>, y para marcar cosas especiales, el resto de las etiquetas van <b>por dentro</b> de los <b>p</b>.', code('''<p>Lorem ipsum dolor sit.</p>
<b>Lorem ipsum dolor sit.</b>
<em>Lorem ipsum dolor sit.</em>
<u>Lorem ipsum dolor sit.</u>
<span>Lorem ipsum dolor.</span>''')),
  card('Etiquetas de listas','Pueden ser listas <b>ordenadas</b> (con números o pasos) o <b>desordenadas</b> (con viñetas o dibujitos).', code('''<!-- Lista desordenada -->
<ul>
	<li></li>
</ul>

<!-- Lista ordenada -->
<ol>
	<li></li>
</ol>''')),
  card('Etiquetas de tablas','Sirven para construir tablas parecidas a las de Excel.', code('''<table>
	<thead>
		<tr>
			<td></td>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td></td>
		</tr>
	</tbody>
</table>''')),
  card('Etiquetas de formulario','Nos dan <b>campos y acciones</b> para crear formularios.', code('''<form></form>
<input/>
<textarea></textarea>
<select></select>
<option></option>
<button></button>''')),
  card('Etiquetas multimedia','Permiten insertar <b>contenido multimedia</b> como imágenes, audio, video, etc.', code('''<img/>
<iframe></iframe>
<audio></audio>
<source></source>''')),
  card('Etiquetas estructurales','Sirven para separar y organizar el contenido, para <b>que no quede todo en un mismo nivel</b>.', code('''<div></div>
<span></span>''')),
  card('Etiqueta para enlaces','Permite la <b>navegación</b> entre distintas páginas de un sitio web o enlazar <b>webs externas</b>.', code('''<a>Ir a la web</a>''')),
)))
S.append(sec('semanticas',4,'Etiquetas semánticas', grid(
  card('Aplicadas a elementos','', code('''<!-- Ejemplo -->
<figure> <!-- Contenedor descriptivo de la imagen -->
	<img/>
	<figcaption></figcaption> <!-- Pequeña descripción de la imagen -->
</figure>''')),
  card('Estructurales','', code('''<!-- Ejemplos -->
<header></header>
<footer></footer>
<nav></nav>
<section></section>
<article></article>'''))),
  lead='Son <b>etiquetas más descriptivas</b> que nos ayudan a identificar claramente <b>qué tipo de estructura</b> queremos armar. <b>No aplican ningún estilo</b>: sirven para organizar el código y saber qué hay dentro de cada estructura de forma intuitiva.'))
S.append(sec('atributos',5,'Atributos de etiquetas',
  '<div class="solo"><h3>'+asterisk(ACC,15)+'¿Cómo se escriben?</h3>'+code('''<!-- Ejemplo con etiqueta cerrada -->
<etiqueta atributo="contenido-del-atributo"></etiqueta>

<!-- Ejemplo con etiqueta abierta -->
<etiqueta atributo="contenido-del-atributo" />''')+'</div>'+
  callout('<b>Importante:</b> el contenido se escribe <b>sin espacios ni eñes</b>. Si querés poner más de una palabra, separalas con guiones (-). <i>Excepciones: <b>alt</b> y <b>placeholder</b>.</i>'),
  lead='Los atributos son una <b>herramienta</b> que nos permite darle <b>características especiales</b> a una etiqueta.', newpage=False))
S.append(sec('tipos-atributos',6,'Tipos de atributos', grid(
  card('Atributos básicos','Se usan en la <b>mayoría</b> de las etiquetas. Sirven para <b>nombrarlas y referenciarlas</b> a la hora de <b>agregar estilos</b> con CSS.', code('''<div id="identificador"></div>
<div class="clase"></div>
<div style="estilo en línea"></div>
<div title="titulo"></div>''')),
  card('Atributos particulares','Son <b>específicos o necesarios</b> para usar <b>correctamente</b> algunas etiquetas.', code('''<input type="tipo-de-input" value="valor" placeholder="Texto de ayuda"/>

<img src="enlace-de-imagen" alt="texto alternativo de la imagen" />''')),
  card('Atributos de eventos','Sirven para <b>agregar funcionalidades</b> con JavaScript cuando la persona usuaria realiza <b>ciertos eventos</b>.', code('''<!-- Detecta el click -->
<div onclick="función"></div>

<!-- Detecta cuando el mouse pasa sobre el elemento -->
<div onmouseover="función"></div>''')),
  card('Atributos de foco','Agregan funcionalidades relacionadas con el momento en que <b>se hace foco</b> en un elemento.', code('''<!-- Vincula una tecla al elemento: si se presiona, se activa el elemento -->
<div accesskey="tecla"></div>'''))) +
  callout('¿Querés <b>probar</b> todas las etiquetas y atributos en tiempo real? Usá <a href="https://replay-playground.vercel.app/">Replay</a>: vas a poder <b>jugar, probar y ver</b> cómo se ven y cómo reaccionan los elementos al instante.')))
S.append(sec('anidar',7,'Anidando etiquetas', grid(
  card('¿Cómo se anida correctamente?','', code('''<etiqueta-padre>
	<etiqueta-hija>
	</etiqueta-hija>
</etiqueta-padre>''')),
  card('Ejemplo','', code('''<div>
	<h1>Hola Mundo!</h1>
	<p>¿Cómo están? Acá todo <b>bien</b></p>
</div>'''))),
  lead='<b>Anidar etiquetas</b> es clave en cualquier archivo HTML. Cuando hablamos de anidar, nos referimos a <b>meter una etiqueta dentro de otra</b>.'))
S.append(sec('estructura',8,'Estructura base para HTML',
  code('''<!DOCTYPE html>
<html lang="es">
	<head>
		<meta charset="UTF-8">
		<meta http-equiv="X-UA-Compatible" content="IE=edge">
		<meta name="viewport" content="width=device-width, initial-scale=1.0">
		<title>Document</title>
	</head>
	<body>
		<!-- Acá va tu contenido! -->
	</body>
</html>''') + '<div style="height:5mm"></div>' +
  callout('No te olvides de que <b>la extensión</b> del archivo siempre tiene que ser <b>.html</b>. <i>Ejemplo: index.html</i>'),
  lead='Te dejo la <b>estructura básica</b> de un HTML vacío para <b>empezar tus archivos</b>.', newpage=False))
S.append(sec('extra',9,'Tutoriales, ejercicios y juegos',
  links([('Cómo agregar un favicon','https://www.hostinger.com.ar/tutoriales/anadir-favicon'),
         ('Markup: juego de HTML','https://markup.roppychop.com/'),
         ('freeCodeCamp: Responsive Web Design','https://www.freecodecamp.org/learn/2022/responsive-web-design/')]), newpage=False))
S.append(sec('links',10,'Links útiles',
  links([('HTML Reference','https://htmlreference.io/'),('Replay Playground','https://replay-playground.vercel.app/'),
         ('W3Schools: HTML','https://www.w3schools.com/html/default.asp'),('MDN: Aprender HTML','https://developer.mozilla.org/es/docs/Learn/HTML'),
         ('VS Code: HTML','https://code.visualstudio.com/docs/languages/html'),('VS Code: Emmet','https://code.visualstudio.com/docs/editor/emmet'),
         ('Atajos de VS Code · Windows','https://code.visualstudio.com/shortcuts/keyboard-shortcuts-windows.pdf'),
         ('Atajos de VS Code · macOS','https://code.visualstudio.com/shortcuts/keyboard-shortcuts-macos.pdf'),
         ('Atajos de VS Code · Linux','https://code.visualstudio.com/shortcuts/keyboard-shortcuts-linux.pdf')]) + ending('HTML'), newpage=False))

toc_items=[('tipos-escritura','Etiquetas según cómo se escriben'),('tipos-comportamiento','Etiquetas según su comportamiento'),('clasicas','Etiquetas clásicas'),('semanticas','Etiquetas semánticas'),('atributos','Atributos de etiquetas'),('tipos-atributos','Tipos de atributos'),('anidar','Anidando etiquetas'),('estructura','Estructura base para HTML'),('extra','Tutoriales, ejercicios y juegos'),('links','Links útiles y encuesta')]
body = cover('Guía de programación','HTML','El Lenguaje de Marcas de Hipertexto (<i>HyperText Markup Language</i>) es el componente más básico de la web. Define el <b>significado</b> y la <b>estructura</b> del contenido, como si fuera su esqueleto. Para eso usa <b>elementos</b> que se marcan con <b>etiquetas</b>.','#f9b088') + '<main>' + toc(toc_items) + ''.join(S) + '</main>'
open(os.path.join(HERE, 'html.html'),'w').write(page('Guía de HTML · Replay',ACC,ACC_L,'#f6c544',body))
