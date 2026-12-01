import { cssModernNotes } from './css/modern.js';
import { cssPropertyNotes } from './css/properties.js';
import { makeNote as note } from './notes.js';

const w3 = 'https://www.w3.org/TR/';

export const cssNotes = [
	note('flexbox', 'Flexbox', 'Layout', 'Alinea y distribuye elementos en un eje.',
		'Úsalo en barras de herramientas, navegación y filas o columnas de controles.',
		'.toolbar {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}', w3 + 'css-flexbox-1/'),
	note('grid', 'Grid', 'Layout', 'Organiza elementos en filas y columnas.',
		'Úsalo cuando ambos ejes forman parte del diseño, como en una cuadrícula de tarjetas.',
		'.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));\n  gap: 1rem;\n}', w3 + 'css-grid-2/'),
	note('gap', 'gap', 'Layout', 'Define el espacio entre elementos o pistas.',
		'Úsalo en el contenedor para definir separación interna sin añadir márgenes exteriores a cada hijo.',
		'.actions {\n  display: flex;\n  gap: 0.5rem;\n}', w3 + 'css-align-3/#gaps'),
	note('box-sizing', 'box-sizing', 'Layout', 'Controla qué incluye el ancho y alto de una caja.',
		'Usa border-box cuando quieras que el padding y el borde ya estén incluidos en el tamaño declarado.',
		'*, *::before, *::after {\n  box-sizing: border-box;\n}', w3 + 'css-sizing-3/#box-sizing'),
	note('position-sticky', 'position: sticky', 'Layout', 'Fija temporalmente un elemento dentro de su contenedor de desplazamiento.',
		'Declara un límite como top o inset-block-start. Revisa qué ancestro establece el contenedor de desplazamiento.',
		'.index {\n  position: sticky;\n  inset-block-start: 1rem;\n}', w3 + 'css-position-3/#sticky-pos', 'contextual'),
	note('custom-properties', 'Propiedades personalizadas', 'Cascada', 'Reutiliza valores de CSS mediante nombres que comienzan con dos guiones.',
		'Úsalas para colores, espacios y valores que cambian por tema o componente.',
		':root {\n  --accent: #01a1fd;\n}\n\n.link { color: var(--accent, #005fa0); }', w3 + 'css-variables-1/'),
	note('cascade-layers', '@layer', 'Cascada', 'Controla la prioridad entre capas de estilos.',
		'Úsalo cuando combinas estilos base, componentes y utilidades. Declara el orden de las capas al inicio.',
		'@layer base, components;\n\n@layer base { a { color: inherit; } }\n@layer components { .doc-link { color: #006aa8; } }', w3 + 'css-cascade-5/#layering', 'contextual'),
	note('focus-visible', ':focus-visible', 'Selectores', 'Selecciona elementos enfocados cuando el navegador indica que conviene mostrar el foco.',
		'Úsalo para aportar un contorno visible al navegar con teclado. Conserva un indicador de foco perceptible.',
		'a:focus-visible, button:focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: 4px;\n}', w3 + 'selectors-4/#the-focus-visible-pseudo'),
	note('has', ':has()', 'Selectores', 'Selecciona un elemento según una relación con otros elementos.',
		'Úsalo si el estilo de un contenedor depende de sus hijos. Mantén el selector acotado al componente.',
		'.card:has(> img) {\n  padding-block-start: 0;\n}', w3 + 'selectors-4/#relational', 'contextual'),
	note('media-queries', '@media', 'Diseño adaptable', 'Aplica estilos cuando una condición del entorno se cumple.',
		'Úsalo para adaptar el layout al tamaño de la ventana o respetar preferencias como movimiento reducido.',
		'@media (width < 45rem) {\n  .layout { grid-template-columns: 1fr; }\n}', w3 + 'mediaqueries-4/'),
	note('clamp', 'clamp()', 'Diseño adaptable', 'Limita un valor fluido entre un mínimo y un máximo.',
		'Úsalo para tipografía o espacios fluidos. Comprueba que el contenido siga siendo legible con zoom.',
		'h1 { font-size: clamp(2rem, 1rem + 4vw, 4rem); }', w3 + 'css-values-4/#funcdef-clamp', 'contextual'),
	note('clip', 'clip', 'CSS heredado', 'Propiedad de recorte de CSS marcada como deprecada.',
		'Usa clip-path para recortes nuevos. Con inset() especificas distancias respecto a los bordes de la caja.',
		'.thumbnail { clip-path: inset(0 1rem); }', w3 + 'css-masking-1/#clip-property', 'obsoleto'),
	...cssPropertyNotes,
	...cssModernNotes
];
