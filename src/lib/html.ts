import { htmlNote as note } from './html/define.js';
import { documentNotes } from './html/document.js';
import { formsAndTablesNotes } from './html/forms-tables.js';
import { obsoleteNotes } from './html/obsolete.js';
import { textNotes } from './html/text.js';

const starterNotes = [
	note('main', 'Estructura', 'Identifica el contenido principal de la página.',
		'Usa un solo main visible. Deja la navegación global y el pie compartido fuera.',
		'<main id="contenido">\n  <h1>Referencia HTML</h1>\n</main>', 'grouping-content.html#the-main-element'),
	note('nav', 'Estructura', 'Agrupa los enlaces principales de navegación.',
		'Si hay varios bloques de navegación, dale un nombre accesible distinto a cada uno.',
		'<nav aria-label="Principal">\n  <a href="/">Inicio</a>\n  <a href="/html">HTML</a>\n</nav>', 'sections.html#the-nav-element'),
	note('header', 'Estructura', 'Agrupa contenido introductorio o ayudas de navegación.',
		'Puedes usarlo para la cabecera del sitio o para la introducción de un artículo.',
		'<header>\n  <h1>Mi proyecto</h1>\n  <p>Guía de uso</p>\n</header>', 'sections.html#the-header-element'),
	note('footer', 'Estructura', 'Agrupa información de cierre de una página o sección.',
		'Úsalo para autoría, enlaces relacionados o información legal.',
		'<footer>\n  <a href="/contacto">Contacto</a>\n</footer>', 'sections.html#the-footer-element'),
	note('article', 'Estructura', 'Representa contenido que tiene sentido de forma independiente.',
		'Úsalo para una entrada, un artículo o una ficha que se pueda compartir por separado.',
		'<article>\n  <h2>Cómo usar HTML semántico</h2>\n  <p>Empieza por la estructura.</p>\n</article>', 'sections.html#the-article-element'),
	note('section', 'Estructura', 'Agrupa contenido que comparte un tema.',
		'Incluye un encabezado cuando ayude a identificar el tema. Para un contenedor de estilos, usa div.',
		'<section>\n  <h2>Instalación</h2>\n  <p>Descarga el paquete.</p>\n</section>', 'sections.html#the-section-element', 'contextual'),
	note('div', 'Estructura', 'Agrupa elementos en un contenedor genérico.',
		'Úsalo para aplicar un layout o estilos cuando ningún elemento semántico describe el contenido.',
		'<div class="grid">\n  <article>Primera ficha</article>\n  <article>Segunda ficha</article>\n</div>', 'grouping-content.html#the-div-element', 'contextual'),
	note('h1', 'Encabezados', 'Marca un encabezado de primer nivel.',
		'Usa un h1 descriptivo como título principal y ordena las subsecciones con h2, h3 y los niveles siguientes.',
		'<h1>Guía de HTML</h1>\n<h2>Formularios</h2>\n<h3>Validación</h3>', 'sections.html#the-h1,-h2,-h3,-h4,-h5,-and-h6-elements'),
	note('p', 'Texto', 'Representa un párrafo.',
		'Úsalo para bloques de prosa y mueve las listas o secciones fuera del párrafo.',
		'<p>HTML define la estructura de un documento web.</p>', 'grouping-content.html#the-p-element'),
	note('a', 'Texto', 'Crea un enlace cuando tiene un atributo href.',
		'Usa un texto que describa el destino. Para una acción en la página, usa button.',
		'<a href="/html">Consultar la referencia HTML</a>', 'text-level-semantics.html#the-a-element'),
	note('ul', 'Listas', 'Agrupa una lista en la que el orden no importa.',
		'Usa li para sus elementos. Si la secuencia importa, usa ol.',
		'<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>', 'grouping-content.html#the-ul-element'),
	note('code', 'Texto', 'Representa un fragmento de código.',
		'Para un bloque que deba conservar saltos de línea e indentación, combínalo con pre.',
		'<pre><code>const total = 2 + 2;\nconsole.log(total);</code></pre>', 'text-level-semantics.html#the-code-element'),
	note('img', 'Multimedia', 'Inserta una imagen en el documento.',
		'Escribe un alt con el significado de la imagen. Usa alt vacío para imágenes decorativas y declara sus dimensiones.',
		'<img src="/mapa.png" alt="Mapa de la ruta" width="640" height="360">', 'embedded-content.html#the-img-element'),
	note('form', 'Formularios', 'Agrupa controles para enviar datos.',
		'Define action y method según el destino y el tipo de operación. Asocia cada campo a su etiqueta.',
		'<form action="/buscar" method="get">\n  <label for="q">Buscar</label>\n  <input id="q" name="q" type="search">\n  <button type="submit">Buscar</button>\n</form>', 'forms.html#the-form-element'),
	note('label', 'Formularios', 'Identifica un control de formulario.',
		'Haz que el atributo for coincida con el id del control o incluye el control dentro de label.',
		'<label for="correo">Correo</label>\n<input id="correo" name="correo" type="email">', 'forms.html#the-label-element'),
	note('input', 'Formularios', 'Recoge datos según el tipo de campo.',
		'Elige un type adecuado y da al campo un name si necesitas que su valor se envíe con el formulario.',
		'<label for="correo">Correo</label>\n<input id="correo" name="correo" type="email" autocomplete="email" required>', 'input.html#the-input-element'),
	note('button', 'Formularios', 'Ejecuta una acción o envía un formulario.',
		'Declara type="button" para acciones locales y type="submit" para enviar el formulario.',
		'<button type="button">Abrir filtros</button>', 'form-elements.html#the-button-element'),
	note('details', 'Interacción', 'Muestra y oculta contenido con un control nativo.',
		'Usa summary para describir el contenido que se puede desplegar.',
		'<details>\n  <summary>Ver requisitos</summary>\n  <p>Necesitas conexión para la primera visita.</p>\n</details>', 'interactive-elements.html#the-details-element'),
	note('table', 'Tablas', 'Representa datos con filas y columnas.',
		'Añade caption para describir la tabla y marca los encabezados con th. Usa CSS para los layouts.',
		'<table>\n  <caption>Resultados</caption>\n  <tr><th scope="col">Nombre</th><th scope="col">Total</th></tr>\n  <tr><td>Ana</td><td>12</td></tr>\n</table>', 'tables.html#the-table-element', 'contextual')
];

const doctype = note(
	'doctype', 'Documento', 'Declara el tipo de documento HTML al inicio del archivo.',
	'Es una declaración. Ponla antes del elemento html para que el navegador use el modo estándar.',
	'<!doctype html>\n<html lang="es">\n  <head><title>Mi sitio</title></head>\n  <body><h1>Inicio</h1></body>\n</html>',
	'syntax.html#the-doctype', 'recomendado', '<!doctype html>'
);

const groupOrder = [
	'Documento', 'Estructura', 'Encabezados', 'Texto', 'Anotaciones de texto', 'Citas y ediciones',
	'Listas', 'Figuras', 'Multimedia', 'Contenido incrustado', 'Formularios', 'Interacción',
	'Tablas', 'Scripts y componentes', 'HTML heredado'
];
const groupRank = (group: string) => {
	const rank = groupOrder.indexOf(group);
	return rank < 0 ? groupOrder.length : rank;
};

export const htmlNotes = [doctype, ...starterNotes, ...documentNotes, ...textNotes, ...formsAndTablesNotes, ...obsoleteNotes]
	.sort((a, b) => groupRank(a.group) - groupRank(b.group));
