export const topics = {
	html: {
		name: 'HTML',
		description: 'Referencia de elementos del estándar HTML, con ejemplos y reemplazos para etiquetas obsoletas.',
		sourceLabel: 'Ver en el estándar HTML'
	},
	css: {
		name: 'CSS',
		description: 'Selectores, layout y estilos para interfaces adaptables.',
		sourceLabel: 'Ver en la especificación CSS'
	},
	js: {
		name: 'JavaScript',
		description: 'Sintaxis, colecciones, módulos y código asíncrono.',
		sourceLabel: 'Ver en el estándar ECMAScript'
	},
	ts: {
		name: 'TypeScript',
		description: 'Tipos, inferencia y configuración para proyectos TypeScript.',
		sourceLabel: 'Ver en la documentación de TypeScript'
	}
} as const;

export type Topic = keyof typeof topics;
export const topicIds = Object.keys(topics) as Topic[];

export function isTopic(value: string): value is Topic {
	return Object.hasOwn(topics, value);
}
