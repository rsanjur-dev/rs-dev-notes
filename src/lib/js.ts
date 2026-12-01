import { jsLanguageNotes } from './js/language.js';
import { jsIntlNotes } from './js/intl.js';
import { jsGlobalNotes } from './js/globals.js';
import { jsWebNotes } from './js/web.js';
import { makeNote as note } from './notes.js';

const ecma = 'https://tc39.es/ecma262/';

export const jsNotes = [
	note('const-let', 'const y let', 'Sintaxis', 'Declaran variables con alcance de bloque.',
		'Usa const cuando no reasignas la variable y let cuando sí. const permite mutar el objeto al que apunta.',
		'const names = ["Ana"];\nnames.push("Leo");\nlet page = 1;\npage += 1;', ecma + '#sec-let-and-const-declarations'),
	note('optional-chaining', '?.', 'Sintaxis', 'Accede a una propiedad y devuelve undefined si el receptor es null o undefined.',
		'Úsalo para datos opcionales. Si la ausencia representa un error, manéjala explícitamente.',
		'const profile = {};\nconst city = profile.address?.city;', ecma + '#sec-optional-chains'),
	note('nullish-coalescing', '??', 'Sintaxis', 'Da un valor por defecto cuando el primero es null o undefined.',
		'Úsalo cuando false, cero o una cadena vacía son valores válidos.',
		'const savedCount = 0;\nconst count = savedCount ?? 10;', ecma + '#sec-binary-logical-operators'),
	note('destructuring', 'Desestructuración', 'Sintaxis', 'Asigna propiedades o posiciones a variables en una sola expresión.',
		'Úsala cuando los nombres resultantes sean claros. Puedes asignar valores por defecto para propiedades undefined.',
		'const issue = { title: "Buscar fichas" };\nconst { title, status = "abierto" } = issue;', ecma + '#sec-destructuring-binding-patterns'),
	note('array-map', 'Array.prototype.map()', 'Colecciones', 'Crea un array con un resultado por cada elemento existente.',
		'Úsalo para transformar datos. Si necesitas seleccionar solo algunos elementos, usa filter().',
		'const names = ["Ana", "Leo"];\nconst labels = names.map((name) => `Hola, ${name}`);', ecma + '#sec-array.prototype.map'),
	note('array-filter', 'Array.prototype.filter()', 'Colecciones', 'Crea un array con los elementos que pasan una condición.',
		'Úsalo para listas de resultados o estados visibles. La función debe devolver un valor evaluable como booleano.',
		'const prices = [6, 15, 3];\nconst affordable = prices.filter((price) => price <= 10);', ecma + '#sec-array.prototype.filter'),
	note('array-find', 'Array.prototype.find()', 'Colecciones', 'Devuelve el primer elemento que cumple una condición.',
		'Úsalo cuando buscas un solo resultado. Maneja undefined cuando puede faltar.',
		'const notes = [{ slug: "grid" }];\nconst grid = notes.find((note) => note.slug === "grid");', ecma + '#sec-array.prototype.find'),
	note('set', 'Set', 'Colecciones', 'Guarda valores únicos y conserva el orden de inserción.',
		'Úsalo para pertenencia y para deduplicar valores primitivos. Los objetos se comparan por identidad.',
		'const tags = ["html", "css", "html"];\nconst uniqueTags = [...new Set(tags)];', ecma + '#sec-set-objects', 'contextual'),
	note('async-await', 'async / await', 'Asincronía', 'Pausa la ejecución de una función async hasta que una promesa se resuelve o rechaza.',
		'Úsalo para flujos asíncronos secuenciales. Maneja los rechazos donde puedas decidir qué hacer.',
		'async function loadTitle(loadNote) {\n  const note = await loadNote();\n  return note.title;\n}', ecma + '#sec-async-function-definitions'),
	note('promise-all', 'Promise.all()', 'Asincronía', 'Espera varias promesas y conserva el orden de entrada en los resultados.',
		'Úsalo para tareas independientes cuando cualquier fallo invalida el resultado conjunto.',
		'const [html, css] = await Promise.all([\n  loadSection("html"),\n  loadSection("css")\n]);', ecma + '#sec-promise.all', 'contextual'),
	note('esm', 'import / export', 'Módulos', 'Conecta módulos por medio de importaciones y exportaciones.',
		'Usa exportaciones con nombre cuando te convenga importar varias funciones explícitamente.',
		'// math.js\nexport const double = (n) => n * 2;\n\n// main.js\nimport { double } from "./math.js";', ecma + '#sec-imports'),
	note('substr', 'String.prototype.substr()', 'JavaScript heredado', 'Método heredado de compatibilidad para extraer texto por inicio y longitud.',
		'Para argumentos no negativos, puedes reemplazarlo con slice(inicio, inicio + longitud). Revisa los límites si la llamada original admite negativos.',
		'const text = "javascript";\nconst start = 4;\nconst characterCount = 6;\nconst result = text.slice(start, start + characterCount);', ecma + '#sec-string.prototype.substr', 'obsoleto'),
	...jsGlobalNotes,
	...jsLanguageNotes,
	...jsWebNotes,
	...jsIntlNotes
];
