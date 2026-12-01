import { tsUtilityNotes } from './ts/utilities.js';
import { tsHandbookNotes } from './ts/handbook.js';
import { makeNote as note } from './notes.js';

const docs = 'https://www.typescriptlang.org/docs/';
const handbook = docs + 'handbook/2/';
const everyday = handbook + 'everyday-types.html';

export const tsNotes = [
	note('type-alias', 'type', 'Tipos', 'Da un nombre a un tipo, incluidas uniones y tipos de objetos.',
		'Úsalo para compartir un tipo o expresar una unión de valores concretos.',
		'type Status = "draft" | "published";\nconst current: Status = "draft";', everyday + '#type-aliases'),
	note('interface', 'interface', 'Tipos', 'Describe la forma de un objeto.',
		'Úsala para contratos de objetos que quieras extender o implementar. Los alias type también pueden describir objetos.',
		'interface Note {\n  slug: string;\n  title: string;\n}', everyday + '#interfaces', 'contextual'),
	note('unknown', 'unknown', 'Tipos', 'Representa un valor cuyo tipo todavía debes comprobar.',
		'Úsalo para datos externos. Antes de leer propiedades, comprueba el tipo o valida su estructura.',
		'function label(value: unknown) {\n  return typeof value === "string" ? value.trim() : "";\n}', handbook + 'functions.html#unknown'),
	note('union-types', 'Tipos unión', 'Tipos', 'Permiten varios tipos o valores posibles.',
		'Úsalos si una operación acepta un conjunto limitado de variantes y el código puede distinguirlas.',
		'function format(value: string | number) {\n  return typeof value === "number" ? value.toFixed(2) : value;\n}', everyday + '#union-types'),
	note('narrowing', 'Narrowing', 'Tipos', 'Refina el tipo de un valor con comprobaciones del flujo de control.',
		'Usa comprobaciones como typeof o comparaciones explícitas cuando una variante necesite un tratamiento distinto.',
		'function size(value: string | string[]) {\n  return typeof value === "string" ? value.trim().length : value.length;\n}', handbook + 'narrowing.html'),
	note('discriminated-unions', 'Uniones discriminadas', 'Tipos', 'Distingue variantes de objetos mediante una propiedad común.',
		'Úsalas para estados con datos distintos, como una respuesta exitosa o un error.',
		'type Result =\n  | { kind: "ok"; value: string }\n  | { kind: "error"; message: string };\n\nfunction label(result: Result) {\n  return result.kind === "ok" ? result.value : result.message;\n}', handbook + 'narrowing.html#discriminated-unions'),
	note('generics', 'Genéricos', 'Composición', 'Expresan una relación entre tipos que dependen del uso.',
		'Úsalos cuando un argumento determina el tipo de salida o guarda relación con otro argumento.',
		'function first<T>(items: readonly T[]): T | undefined {\n  return items[0];\n}\n\nconst firstName = first(["Ana", "Leo"]);', handbook + 'generics.html'),
	note('satisfies', 'satisfies', 'Composición', 'Comprueba que una expresión cumple un tipo y conserva la inferencia de la expresión.',
		'Úsalo para objetos de configuración cuando necesitas verificar sus claves y conservar tipos específicos.',
		'type Topic = "html" | "css";\nconst paths = { html: "/html", css: "/css" } satisfies Record<Topic, string>;', docs + 'handbook/release-notes/typescript-4-9.html#the-satisfies-operator', 'contextual'),
	note('keyof', 'keyof', 'Composición', 'Obtiene las claves de un tipo de objeto como un tipo nuevo.',
		'Úsalo junto con un genérico para aceptar una clave válida y devolver el tipo de su valor.',
		'function get<T, K extends keyof T>(object: T, key: K): T[K] {\n  return object[key];\n}', handbook + 'keyof-types.html', 'contextual'),
	note('utility-types', 'Pick, Omit y Partial', 'Composición', 'Derivan tipos de objetos a partir de un tipo existente.',
		'Usa Pick para elegir propiedades, Omit para quitar algunas y Partial para permitir actualizaciones parciales.',
		'type Note = { slug: string; title: string; body: string };\ntype Preview = Pick<Note, "slug" | "title">;\ntype Changes = Partial<Omit<Note, "slug">>;', docs + 'handbook/utility-types.html', 'contextual'),
	note('strict', 'strict', 'Configuración', 'Activa la familia de comprobaciones estrictas del compilador.',
		'Actívalo en proyectos nuevos. Ayuda a detectar valores nulos e inferencias que terminan como any implícito.',
		'{\n  "compilerOptions": {\n    "strict": true\n  }\n}', 'https://www.typescriptlang.org/tsconfig/#strict'),
	note('module-resolution-classic', 'moduleResolution: classic', 'Configuración', 'Estrategia de resolución de módulos retirada en TypeScript 6.0.',
		'Usa bundler para una aplicación que pasa por un bundler, o nodenext si apuntará directamente al entorno moderno de Node.js.',
		'{\n  "compilerOptions": {\n    "module": "preserve",\n    "moduleResolution": "bundler"\n  }\n}', docs + 'handbook/release-notes/typescript-6-0.html#deprecated---moduleresolution-classic', 'obsoleto'),
	...tsUtilityNotes,
	...tsHandbookNotes
];
