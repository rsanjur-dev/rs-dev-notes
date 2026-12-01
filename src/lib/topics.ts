export const topics = {
	html: {
		name: 'HTML',
		description: 'Referencia de elementos del estándar HTML, con ejemplos y reemplazos para etiquetas obsoletas.',
		sourceLabel: 'Ver en el estándar HTML'
	},
	css: {
		name: 'CSS',
		description: 'Propiedades del núcleo de CSS y fichas de layout moderno, selectores, animación y diseño adaptable.',
		sourceLabel: 'Ver en la especificación CSS'
	},
	js: {
		name: 'JavaScript',
		description: 'Nombres globales de ECMAScript, métodos del lenguaje, código asíncrono y APIs web.',
		sourceLabel: 'Ver en la especificación'
	},
	ts: {
		name: 'TypeScript',
		description: 'Tipos utilitarios, patrones del Handbook y opciones de configuración para proyectos TypeScript.',
		sourceLabel: 'Ver en la documentación de TypeScript'
	}
} as const;

export type Topic = keyof typeof topics;
export const topicIds = Object.keys(topics) as Topic[];

export function isTopic(value: string): value is Topic {
	return Object.hasOwn(topics, value);
}
