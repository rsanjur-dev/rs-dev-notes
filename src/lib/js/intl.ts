import { makeNote, type Status } from '../notes.js';

function intl(
	slug: string, name: string, summary: string, advice: string, example: string, anchor: string,
	status: Status = 'contextual'
) {
	return makeNote('intl-' + slug, 'Intl.' + name, 'Internacionalización', summary, advice, example,
		'https://tc39.es/ecma402/#' + anchor, status);
}

export const jsIntlNotes = [
	intl('collator', 'Collator', 'Compara cadenas según el idioma y las reglas de ordenación.',
		'Úsalo para ordenar nombres visibles. Declara numeric si quieres que «Ficha 2» vaya antes de «Ficha 10».',
		'const labels = ["Ficha 10", "Ficha 2"];\nconst order = new Intl.Collator("es-PA", { numeric: true });\nconst sorted = labels.toSorted(order.compare);', 'collator-objects'),
	intl('datetimeformat', 'DateTimeFormat', 'Da formato a fechas y horas según un idioma y una zona horaria.',
		'Declara timeZone cuando la hora publicada deba ser la misma para lectores en zonas distintas.',
		'const date = new Date("2026-12-01T14:00:00Z");\nconst formatter = new Intl.DateTimeFormat("es-PA", {\n  timeZone: "America/Panama", dateStyle: "long", timeStyle: "short"\n});\nconsole.log(formatter.format(date));', 'datetimeformat-objects', 'recomendado'),
	intl('displaynames', 'DisplayNames', 'Devuelve nombres visibles para códigos de región, idioma o moneda.',
		'Elige type según el código que tengas. Usa los códigos al guardar datos y los nombres localizados al mostrarlos.',
		'const regions = new Intl.DisplayNames(["es-PA"], { type: "region" });\nconsole.log(regions.of("PA"));', 'intl-displaynames-objects'),
	intl('durationformat', 'DurationFormat', 'Combina unidades de una duración en una representación localizada.',
		'Úsalo con intervalos que ya estén expresados en unidades. Comprueba su disponibilidad si admites entornos que aún no lo implementan.',
		'if (typeof Intl.DurationFormat === "function") {\n  const format = new Intl.DurationFormat("es-PA", { style: "short" });\n  console.log(format.format({ hours: 2, minutes: 10 }));\n}', 'durationformat-objects'),
	intl('listformat', 'ListFormat', 'Une una lista con separadores y conectores propios del idioma.',
		'Úsalo donde la interfaz enumera varios elementos. Elige conjunction para «y» y disjunction para «o».',
		'const options = ["HTML", "CSS", "TypeScript"];\nconst list = new Intl.ListFormat("es-PA", { type: "conjunction" });\nconsole.log(list.format(options));', 'listformat-objects'),
	intl('locale', 'Locale', 'Representa un identificador de idioma, variante y región.',
		'Úsalo si necesitas examinar las partes de una etiqueta como es-PA o añadir opciones de idioma sin concatenar cadenas.',
		'const locale = new Intl.Locale("es-PA");\nconsole.log(locale.language, locale.region);', 'locale-objects'),
	intl('numberformat', 'NumberFormat', 'Da formato localizado a números, monedas, porcentajes y algunas unidades.',
		'Declara la moneda explícitamente. Conserva el valor numérico original para hacer cálculos.',
		'const price = new Intl.NumberFormat("es-PA", { style: "currency", currency: "PAB" });\nconsole.log(price.format(12.5));', 'numberformat-objects', 'recomendado'),
	intl('pluralrules', 'PluralRules', 'Selecciona la categoría gramatical de plural de un número.',
		'Úsalo para elegir entre traducciones. Incluye una variante other como respaldo y contempla las categorías de cada idioma.',
		'const messages = { one: "ficha", other: "fichas" };\nconst count = 2;\nconst category = new Intl.PluralRules("es-PA").select(count);\nconsole.log(count, messages[category] ?? messages.other);', 'pluralrules-objects'),
	intl('relativetimeformat', 'RelativeTimeFormat', 'Expresa una cantidad de tiempo respecto al momento de referencia.',
		'Pasa un valor negativo para el pasado y uno positivo para el futuro. Calcula de antemano la unidad que vas a mostrar.',
		'const relative = new Intl.RelativeTimeFormat("es-PA", { numeric: "auto" });\nconsole.log(relative.format(-1, "day"));', 'relativetimeformat-objects'),
	intl('segmenter', 'Segmenter', 'Divide texto en grafemas, palabras o frases.',
		'Úsalo para recorrer caracteres percibidos por el lector, incluidos grafemas que ocupan varias unidades de código.',
		'const segments = new Intl.Segmenter("es-PA", { granularity: "grapheme" });\nconst letters = Array.from(segments.segment("a\\u0301rbol"), ({ segment }) => segment);', 'segmenter-objects'),
	intl('get-canonical-locales', 'getCanonicalLocales()', 'Normaliza etiquetas de idioma y quita duplicados.',
		'Úsalo antes de comparar preferencias guardadas. Maneja un posible RangeError si la entrada viene de un formulario.',
		'const locales = Intl.getCanonicalLocales(["ES-pa", "es-PA", "en"]);\nconsole.log(locales);', 'sec-intl.getcanonicallocales'),
	intl('supported-values-of', 'supportedValuesOf()', 'Enumera valores de internacionalización admitidos por el entorno.',
		'Úsalo para poblar opciones cuando dependes de los calendarios, unidades o zonas horarias que reconoce el motor.',
		'const calendars = Intl.supportedValuesOf("calendar");\nconst hasGregorian = calendars.includes("gregory");', 'sec-intl.supportedvaluesof')
];
