export const htmlTips: Record<string, string> = {
	doctype: 'Si una página antigua se comporta distinto con el mismo CSS, consulta document.compatMode en DevTools. BackCompat indica modo quirks.',
	html: 'Declara dir="rtl" en la raíz al publicar una versión en árabe o hebreo y usa propiedades lógicas de CSS para adaptar el diseño.',
	head: 'Comprueba el HTML inicial con «Ver código fuente» cuando necesites que los metadatos estén disponibles desde la primera respuesta.',
	body: 'Coloca un enlace «Saltar al contenido» entre los primeros elementos del body para acortar la navegación con Tab.',
	meta: 'Permite el zoom al configurar el viewport. Evita user-scalable=no y los límites que impedirían ampliar una página en móvil.',
	link: 'Si precargas una fuente WOFF2, declara as="font" y crossorigin para que el navegador pueda reutilizar la descarga al aplicar @font-face.',
	title: 'En un catálogo paginado, añade «Página 2» al título para que las páginas se distingan en el historial.',
	base: 'Antes de introducir base, prueba los enlaces como href="#contacto". También se resuelven contra la URL base y pueden llevar a otro documento.',
	style: 'Usa media="print" en un bloque de estilos para aplicar sus reglas solo al imprimir.',
	main: 'Si usas un enlace para saltar al contenido, apunta al id de main y comprueba con Tab que la siguiente pulsación siga desde esa región.',
	nav: 'Marca el enlace de la página activa con aria-current="page" para distinguirlo también en tecnologías de asistencia.',
	header: 'Si la cabecera es fija, ajusta scroll-margin-block-start de los destinos de enlaces internos para que sus títulos queden visibles.',
	footer: 'En un listado de entradas, usa enlaces de pie específicos como «Historial de este artículo» para que se entiendan al recorrerlos fuera de contexto.',
	article: 'En un listado de artículos, enlaza cada encabezado a su URL individual para que la ficha se pueda abrir o compartir directamente.',
	section: 'Si una sección debe aparecer como región en la navegación asistida, asígnale aria-labelledby con el id de su encabezado.',
	div: 'Si un contenedor cambia el reparto de espacio en Grid o Flexbox, revisa si puedes eliminarlo y usar los elementos hijos directamente.',
	address: 'En un teléfono de contacto, usa un href tel: con código de país para que pueda marcarse también desde el extranjero.',
	aside: 'Si una nota complementaria interrumpe varias veces la lectura en móvil, prueba colocarla después del bloque al que se refiere.',
	search: 'Si el sitio tiene búsqueda global y búsqueda en la página, distingue ambas regiones con nombres como «En todo el sitio» y «En esta guía».',
	h1: 'En páginas generadas desde una plantilla, revisa que el h1 muestre el nombre de la entrada actual y permita reconocerla al aterrizar por un enlace externo.',
	h2: 'Asigna identificadores estables a los h2 que aparezcan en un índice de contenidos para conservar los enlaces cuando cambie el título.',
	h3: 'Al generar un índice automático, anida cada enlace de h3 bajo el h2 precedente para conservar la relación entre las secciones.',
	h4: 'Si la documentación tiene encabezados repetidos como «Ejemplos», usa identificadores que incluyan el tema padre para evitar colisiones.',
	h5: 'Recorre los h5 con la lista de encabezados del lector de pantalla. Un título como «Intervalo de reintento» se entiende mejor aislado que «Opciones».',
	h6: 'En un generador de índices, limita el nivel calculado a los encabezados que existen. El HTML no interpreta un h7 como encabezado.',
	hgroup: 'Para un enlace a una sección con hgroup, pon el id en su encabezado para que el destino coincida con el que detecta un índice automático.',
	p: 'En prosa larga, prueba un ancho de lectura en torno a 65ch con max-inline-size para reducir el recorrido horizontal.',
	a: 'Deja que Ctrl o Cmd más clic abra otra pestaña al añadir navegación con JavaScript. Intercepta únicamente la activación que maneja tu aplicación.',
	code: 'Mantén el indicador de terminal fuera del contenido copiable para que un lector pueda pegar el comando directamente.',
	b: 'Si marcas palabras clave con b, añade una clase como keyword para controlar su estilo sin cambiar otros fragmentos resaltados.',
	br: 'En poemas o direcciones generados desde datos, inserta br solo entre líneas con contenido para evitar saltos sobrantes al final.',
	em: 'Comprueba qué cambia al leer la frase con énfasis en otra palabra. Marca solo el tramo que afecta a la interpretación.',
	hr: 'Si personalizas la apariencia, comprueba el separador con contraste forzado para que la transición siga siendo perceptible.',
	i: 'Para un extranjerismo, añade lang cuando cambie el idioma del fragmento y la pronunciación pueda beneficiarse de ello.',
	pre: 'En una ficha con código, prueba overflow-x: auto al estrechar la ventana para que una línea larga no ensanche toda la página.',
	small: 'Si el texto secundario contiene condiciones de un formulario, comprueba su contraste y que siga siendo legible al ampliar la página.',
	span: 'Usa textContent al rellenar un span con un nombre escrito por otra persona para que los caracteres de marcado aparezcan literalmente.',
	strong: 'Coloca la advertencia antes del botón que ejecuta la acción para que se lea en el orden en que la persona toma la decisión.',
	wbr: 'Prefiere poner el corte después de una barra en rutas largas para mantener juntos los nombres de directorio al cambiar de línea.',
	abbr: 'Aunque uses title, comprueba que la expansión siga disponible al leer con teclado o en pantalla táctil.',
	bdi: 'Prueba nombres RTL junto a números, paréntesis y dos puntos para detectar signos que puedan desplazarse en la línea.',
	bdo: 'Mantén acotado el tramo que inviertes. Deja el signo de puntuación fuera de bdo cuando pertenezca a la frase que lo contiene.',
	data: 'Lee la propiedad value al procesar el elemento desde JavaScript para que traducir su etiqueta visible no cambie su identificador.',
	dfn: 'Añade un id a la primera definición y enlázala desde pasajes posteriores para evitar repetir la explicación.',
	kbd: 'En una guía multiplataforma, distingue los atajos de macOS y Windows cuando las teclas modificadoras cumplan la misma función.',
	mark: 'Usa una etiqueta visible como «Coincidencia» si el resaltado comunica un estado que también debe entenderse fuera del contexto visual.',
	rp: 'Revisa que no haya espacios añadidos entre los paréntesis de reserva y el texto anotado si el ruby se construye con una plantilla.',
	rt: 'Declara lang en rt si la anotación usa otro idioma que el texto base, por ejemplo, en una glosa bilingüe.',
	ruby: 'Marca por separado cada unidad si las anotaciones deben permanecer alineadas al ajustar la línea en pantallas estrechas.',
	samp: 'Si una salida de terminal ocupa varias líneas, coloca samp dentro de pre para conservar su alineación.',
	sub: 'Agrupa el subíndice de varios caracteres en un solo elemento, como el 12 de un identificador científico.',
	sup: 'Si una llamada en superíndice lleva a una nota, usa un enlace con un destino propio y ofrece un enlace de regreso en la nota.',
	time: 'Para un cierre de inscripciones simultáneo en varios países, guarda la hora con su desplazamiento UTC en datetime.',
	u: 'Al revisar un documento con marcas, concentra la anotación en la palabra afectada para que sea fácil ubicar el cambio en el texto.',
	var: 'Cuando expliques la misma variable en varios párrafos, conserva su grafía y define sus unidades la primera vez.',
	blockquote: 'Si quieres que se pueda comprobar la cita, añade un enlace visible a la página o minuto exacto de la fuente.',
	cite: 'Cuando el título de la obra sirva de enlace, envuelve el cite con a y apunta a la edición a la que haces referencia.',
	del: 'Si el cambio importa al leer en voz alta, añade una etiqueta visible como «Texto eliminado» junto al fragmento.',
	ins: 'Cuando muestres revisiones, acompaña las inserciones con una leyenda textual para que su significado siga claro sin color.',
	q: 'Marca con lang el fragmento en otro idioma cuando quieras que el navegador pueda aplicar las convenciones tipográficas de la cita.',
	s: 'En una oferta, identifica con texto «Precio anterior» y «Precio actual» para que el cambio se entienda sin ver el tachado.',
	ul: 'Si eliminas las viñetas para aplicar un diseño personalizado, comprueba que VoiceOver conserve el anuncio de lista. Úsalo con role="list" si necesitas restaurarlo.',
	dd: 'En metadatos con varios valores, usa un dd por valor si deben crecer o reordenarse de forma independiente.',
	dl: 'Agrupa cada conjunto de dt y dd en un div si necesitas darle un borde o espaciado como unidad.',
	dt: 'Mantén el término visible aunque lo uses como clave en CSS. Las etiquetas generadas desde un pseudoelemento no sustituyen el texto del documento.',
	li: 'En una lista numerada cuya secuencia salta un valor, usa value en el li que debe empezar con el nuevo número.',
	ol: 'Usa start para continuar la numeración de una lista cuando se interrumpe con otro bloque, como un ejemplo entre dos pasos.',
	menu: 'Deja que sus botones se alcancen con Tab salvo que implementes un patrón de menú completo. El elemento no añade navegación con flechas.',
	figcaption: 'Si el texto hace referencia a «Figura 2», conserva ese número como texto en la leyenda para que coincida al copiarla o leerla sin CSS.',
	figure: 'Asigna un id a una figura que citas desde otros párrafos para convertir «ver el plano» en un enlace directo.',
	img: 'Reserva loading="lazy" para las imágenes fuera de la vista inicial. Una imagen principal puede aparecer más tarde si se difiere.',
	audio: 'Cuando haya varios audios en una página, asigna a cada reproductor un nombre accesible que incluya el título del episodio.',
	video: 'Usa playsinline si quieres que el video pueda reproducirse dentro de la página en móvil.',
	track: 'En una pista de tipo captions, añade indicaciones como «[suena la alarma]» si el sonido ayuda a entender lo que sucede.',
	picture: 'Consulta currentSrc del img al depurar qué alternativa se seleccionó para una combinación de ancho y densidad de pantalla.',
	source: 'En audio o video, declara type cuando conozcas el formato para que el navegador pueda descartar alternativas incompatibles antes de descargarlas.',
	canvas: 'Para dibujo nítido en pantallas de alta densidad, escala el búfer según devicePixelRatio y mantén el tamaño visual en CSS.',
	iframe: 'Usa loading="lazy" si el contenido incrustado está fuera de la vista inicial y puede esperar a que la persona se acerque.',
	embed: 'Fija un tamaño legible también en móvil y comprueba el recurso en los navegadores que atenderá la página.',
	object: 'Prueba el contenido alternativo con una URL que devuelve un error para comprobar que el enlace de respaldo sea utilizable.',
	map: 'Si el plano escala con el ancho de pantalla, verifica de nuevo la coincidencia entre las zonas y los destinos al cambiar el tamaño.',
	area: 'Si dos zonas se superponen, coloca primero la más específica, ya que tiene prioridad sobre las posteriores.',
	math: 'Agrupa una expresión como a + b en mrow antes de usarla como numerador para que toda la suma ocupe el mismo lugar en la fracción.',
	svg: 'Si repites un SVG en la misma página, genera ids únicos para gradientes, máscaras y títulos referenciados.',
	form: 'Para enviar un formulario desde código y conservar la validación nativa y el evento submit, usa requestSubmit().',
	label: 'Coloca enlaces de ayuda fuera de la etiqueta para que al tocarlos no se mezcle la navegación con la activación del campo.',
	input: 'Usa un campo de texto para identificadores como códigos postales. Así puedes conservar ceros a la izquierda y usar inputmode si conviene mostrar un teclado numérico.',
	button: 'En un botón que solo muestra un icono, escribe un nombre que describa la acción, como aria-label="Cerrar vista previa".',
	datalist: 'Prueba que las sugerencias se puedan recorrer con teclado en tus navegadores objetivo y deja el campo utilizable aunque el menú no se anuncie.',
	fieldset: 'Al deshabilitar un grupo, comprueba si quieres dejar activo el control del primer legend. Sus descendientes quedan fuera de esa desactivación.',
	legend: 'En una lista de opciones, formula la pregunta común en legend y deja solo la respuesta en el texto de cada opción.',
	meter: 'Usa low, high y optimum para indicar si una lectura baja o alta es deseable, como en el espacio libre de un disco.',
	optgroup: 'Puedes desactivar todas las opciones de un grupo con disabled en optgroup, por ejemplo si los horarios de un día se agotaron.',
	option: 'Usa selected para marcar la elección inicial en el HTML. Consulta option.selected si necesitas conocer la elección actual.',
	output: 'Si el servidor necesita el resultado de un cálculo, valídalo o vuelve a calcularlo allí. El valor de output no viaja con el envío del formulario.',
	progress: 'Anuncia cambios importantes como «Descarga completada» en un texto de estado para evitar un aviso cada vez que cambia el porcentaje.',
	select: 'En un selector required sin multiple ni size mayor que 1, pon una primera option con value="" directamente dentro de select para usarla como instrucción inicial.',
	selectedcontent: 'Pon el texto que deba reflejarse en el botón dentro del option. selectedcontent copia su contenido y no el valor de su atributo label.',
	textarea: 'Usa maxlength si el comentario tiene un límite. Para mensajes con emoji, ten en cuenta que el límite nativo se mide en unidades UTF-16.',
	details: 'Asigna el mismo name a varios details si quieres que abrir uno cierre el que ya está abierto dentro del grupo.',
	dialog: 'Elige el foco inicial al abrir el cuadro. En una confirmación destructiva, pon autofocus en la acción que permite cancelar.',
	summary: 'Si sustituyes el indicador nativo, prueba que se distingan los estados abierto y cerrado sin depender solo del color.',
	table: 'En móvil, coloca las tablas anchas en un contenedor que permita desplazamiento horizontal sin alterar la estructura de filas y celdas.',
	caption: 'En un informe con varias tablas, incluye el período o la unidad común en la leyenda para distinguir cada conjunto de datos.',
	col: 'Aplica text-align a las celdas o a sus selectores. Los estilos de col no se heredan en ellas.',
	colgroup: 'Si un encabezado abarca un grupo de columnas, comprueba que el span de colgroup cubra exactamente la misma cuadrícula que la celda.',
	tbody: 'Puedes usar varios tbody para separar filas por período y alternar fondos por grupo sin tocar el encabezado.',
	td: 'Si una celda usa colspan, verifica que la fila todavía ocupe el número esperado de columnas junto con las celdas que la rodean.',
	tfoot: 'Al filtrar las filas, indica si el total del pie corresponde a los resultados visibles o a todo el conjunto.',
	th: 'En una tabla compleja, asocia celdas de datos con encabezados por medio de headers e ids cuando se crucen varios niveles de títulos.',
	thead: 'Para mantener los encabezados visibles al hacer scroll, prueba position: sticky en las celdas th y comprueba su fondo sobre las filas.',
	tr: 'Conserva el mismo orden de celdas al ordenar una tabla y mueve las filas completas para que cada dato mantenga su encabezado.',
	script: 'Usa async solo para scripts que puedan ejecutarse cuando termine su descarga sin depender del orden de otros scripts.',
	noscript: 'Desactiva JavaScript y recarga para comprobar la alternativa. Un fallo de red en el script por sí solo no activa noscript.',
	'custom-elements': 'Antes de ejecutar código que invoca un método propio del elemento, espera a customElements.whenDefined() si la definición se carga aparte.',
	slot: 'Si quieres leer elementos asignados sin nodos de texto de indentación, consulta assignedElements() en lugar de assignedNodes().',
	template: 'Prepara atributos y texto en el clon antes de insertarlo para que el fragmento llegue al DOM con todos sus datos.',
	acronym: 'Al migrar páginas antiguas, actualiza los selectores CSS y las pruebas que todavía buscan acronym para que reconozcan abbr.',
	applet: 'Si migras un applet que permitía descargar datos, guarda un ejemplo de entrada y salida para comprobar que el reemplazo produzca el mismo resultado.',
	basefont: 'Al retirar basefont, comprueba los controles de formulario por separado. Aplica font: inherit si deben usar la tipografía del texto.',
	bgsound: 'Antes de retirar un sonido de aviso, identifica la información que transmitía y muéstrala también de forma visible, como «Descarga completada».',
	big: 'Prueba la migración al 200 % de zoom con los tamaños expresados en rem, especialmente en celdas y botones de altura fija.',
	blink: 'Si el texto parpadeante avisa de una operación dinámica, usa una región de estado para anunciar el nuevo mensaje sin mover el foco.',
	center: 'Para texto largo, centra el contenedor con margin-inline: auto y conserva la alineación al inicio para facilitar la lectura línea a línea.',
	dir: 'Si las entradas muestran archivos con subcarpetas expandibles, prueba que el nivel de cada carpeta siga claro sin su icono.',
	font: 'Al retirar estilos incrustados heredados, agrupa en una clase los colores que cumplen la misma función para poder comprobar su contraste juntos.',
	frame: 'Conserva la URL de cada vista migrada o redirígela para mantener funcionales los marcadores que apuntaban directamente a ese marco.',
	frameset: 'En el layout nuevo, prueba la vista estrecha y deja que el índice pase encima del contenido si ya no caben ambos en paralelo.',
	isindex: 'Si migras una búsqueda antigua, conserva los nombres de parámetros que acepte el servidor o actualiza juntos el formulario y la ruta.',
	keygen: 'Si el sistema esperaba una solicitud de certificado generada en el navegador, verifica el formato que recibe el servidor antes de reemplazar el flujo de inscripción.',
	listing: 'Compara los espacios y saltos del texto copiado desde el bloque migrado con el original si la salida se pegará en otra herramienta.',
	marquee: 'Si el anuncio anterior traía varios mensajes en movimiento, publícalos como lista para que todas las novedades estén disponibles de inmediato.',
	menuitem: 'Modela un comando que alterna un estado con un botón y aria-pressed cuando la misma etiqueta sigue siendo válida en ambos estados.',
	multicol: 'Prueba la lectura de las columnas con zoom alto, especialmente si quedan en un contenedor de altura fija y generan columnas laterales.',
	nextid: 'Antes de renombrar ids antiguos, busca enlaces que ya usen sus fragmentos y conserva los identificadores publicados cuando sea posible.',
	nobr: 'Para una cantidad corta con unidad, un espacio indivisible entre «10» y «km» evita separarlas sin envolver toda la frase.',
	noembed: 'Prueba también el enlace alternativo con el visor interno de PDF desactivado si ese es el tipo de archivo que ofrecía la página.',
	noframes: 'Compara la versión migrada con las rutas que solo enlazaba noframes para conservar ayudas que no aparecían en los marcos.',
	param: 'Al migrar un parámetro que configuraba el visor, comprueba en la documentación del reemplazo si corresponde a un atributo o a una opción propia.',
	plaintext: 'En una migración de archivos antiguos, recupera primero el fragmento desde el HTML fuente. El DOM ya interpreta todo lo posterior como texto.',
	rb: 'Cuando haya varias bases seguidas, verifica visualmente que cada lectura siga alineada con su base al estrechar la columna.',
	rtc: 'Comprueba las dos capas de una anotación migrada en móvil. Las anotaciones dobles pueden necesitar más interlineado.',
	spacer: 'Usa margin-block para separar bloques de artículos en páginas que también deban admitir otra dirección de escritura.',
	strike: 'Si un dato tachado convive con uno actualizado, añade una etiqueta de estado que permita distinguirlos al copiar el texto.',
	tt: 'Al convertir ejemplos de terminal, revisa cuáles son comandos y cuáles son resultados para conservar la diferencia al aplicar los estilos.',
	xmp: 'Si construyes el bloque desde JavaScript, asigna el ejemplo con textContent para que se conserve el marcado escrito por el usuario.'
};

const mediaEvents = [
	['loadstart', 'El navegador empieza a cargar un recurso multimedia.'],
	['loadedmetadata', 'Ya se pueden consultar metadatos como la duración y, para video, las dimensiones intrínsecas.'],
	['loadeddata', 'Ya están disponibles los datos correspondientes a la posición actual de reproducción.'],
	['canplay', 'Hay datos suficientes para empezar a reproducir. Aún podría interrumpirse por falta de datos.'],
	['play', 'Se ha solicitado la reproducción y paused pasó a false. Puede que todavía se estén cargando datos.'],
	['playing', 'La reproducción comienza o se reanuda después de una espera.'],
	['pause', 'La reproducción pasa al estado de pausa.'],
	['waiting', 'La reproducción queda a la espera de más datos.'],
	['stalled', 'El navegador intenta descargar más datos, pero dejaron de llegarle.'],
	['seeking', 'Comienza un salto a otra posición de reproducción.'],
	['seeked', 'Termina el salto a otra posición de reproducción.'],
	['timeupdate', 'Se actualiza la posición de reproducción. La frecuencia puede variar con la carga de trabajo del navegador.'],
	['durationchange', 'Cambia la duración que comunica el reproductor.'],
	['volumechange', 'Cambia volume o muted.'],
	['ratechange', 'Cambia la velocidad de reproducción actual o predeterminada.'],
	['ended', 'La reproducción llega al final. Con loop y velocidad no negativa suele volver al inicio sin emitirlo.'],
	['error', 'Ocurre un fallo del recurso multimedia. Consulta la propiedad error del reproductor para conocer la causa.']
] as const;

export const htmlEvents: Record<string, readonly (readonly [name: string, description: string])[]> = {
	a: [
		['click', 'Se activa el enlace, incluso al pulsar Enter cuando tiene el foco. Puedes cancelar la navegación predeterminada con preventDefault().']
	],
	area: [
		['click', 'Se activa la zona enlazada del mapa. Si el usuario pulsa donde se superponen dos zonas, recibe el evento la que queda encima.']
	],
	audio: mediaEvents,
	body: [
		['load', 'Termina la carga del documento, incluidos los recursos que retrasan ese momento. El manejador onload de body corresponde a Window.'],
		['pageshow', 'Se muestra la página, incluso si se restaura desde la caché de navegación. Escucha el evento en Window.'],
		['pagehide', 'La página se oculta al navegar. Escucha el evento en Window y consulta persisted si necesitas saber si puede volver desde la caché de navegación.']
	],
	button: [
		['click', 'Se activa el botón con un puntero, el teclado o click(). Si es un botón de envío, escucha submit en el formulario para procesar los datos.']
	],
	canvas: [
		['contextlost', 'Se pierde el contexto de dibujo 2D y puede ser necesario preparar la interfaz para redibujar.'],
		['contextrestored', 'Vuelve el contexto 2D. Vuelve a configurar el contexto y dibuja el contenido de nuevo.'],
		['webglcontextlost', 'Se pierde un contexto WebGL. Cancela el evento con preventDefault() si tu código está preparado para recuperarse al restaurarlo.'],
		['webglcontextrestored', 'Se restaura el contexto WebGL. Vuelve a crear los búferes, texturas y otros recursos gráficos.']
	],
	details: [
		['toggle', 'Cambia el estado abierto o cerrado. Si varios cambios ocurren en el mismo turno, el navegador puede agruparlos en un solo evento.']
	],
	dialog: [
		['beforetoggle', 'El diálogo está por abrirse o cerrarse al usar su API. Puedes cancelar una apertura con preventDefault(). Comprueba la compatibilidad.'],
		['toggle', 'Se abre o se cierra el diálogo mediante su API. Consulta oldState y newState en navegadores que admitan el evento.'],
		['cancel', 'Se solicita cerrar el diálogo, por ejemplo, al pulsar Escape. Puedes impedir el cierre con preventDefault() cuando la solicitud sea cancelable.'],
		['close', 'El diálogo ya se cerró. Escucha el evento directamente en dialog y consulta returnValue si asignaste un resultado.']
	],
	form: [
		['submit', 'Se intenta enviar el formulario después de la validación nativa cuando esta se aplica. Consulta event.submitter para saber qué control inició el envío.'],
		['reset', 'El formulario está por restaurar los valores iniciales. Puedes impedirlo con preventDefault().'],
		['formdata', 'Se acaba de construir la lista de datos del formulario, en un envío o mediante new FormData(form). Puedes modificar los datos con event.formData.']
	],
	iframe: [
		['load', 'Termina la navegación del marco. El evento puede aparecer aunque el recurso falle, así que por sí solo no confirma que el documento esperado esté disponible.']
	],
	img: [
		['load', 'El navegador ha cargado correctamente la imagen seleccionada. Escucha el evento directamente en img.'],
		['error', 'La imagen no se pudo cargar o decodificar. Puedes usar el evento para mostrar un recurso alternativo.']
	],
	input: [
		['beforeinput', 'En los tipos editables compatibles, una edición está a punto de modificar el valor. Algunas ediciones no permiten cancelar el evento.'],
		['input', 'Una interacción cambia el valor, por ejemplo, al escribir o mover un control de rango. Asignar value desde JavaScript no lo dispara.'],
		['change', 'Se confirma un cambio. En un campo de texto ocurre normalmente al perder el foco si el valor cambió.'],
		['invalid', 'El campo no cumple sus restricciones al validarse. El evento no burbujea. Para escucharlo desde el formulario, registra el listener en fase de captura.'],
		['select', 'Se selecciona texto en un tipo de input que admite selección de texto.'],
		['selectionchange', 'En tipos de texto compatibles, avisa de cambios en la selección o en la posición del cursor. Lee selectionStart y selectionEnd para ubicarla.'],
		['cancel', 'En un campo de archivo, se cierra el selector y el navegador interpreta la acción como una cancelación sin cambios.']
	],
	label: [
		['click', 'Al activar la etiqueta, el navegador puede enfocar o activar el control asociado. Escucha input o change en el control para observar cambios de valor.']
	],
	link: [
		['load', 'Se cargó un recurso enlazado que emite el evento, por ejemplo, una hoja de estilos.'],
		['error', 'Falló la carga de un recurso enlazado que emite el evento, por ejemplo, una hoja de estilos.']
	],
	object: [
		['load', 'Se ha cargado el recurso que representa el elemento.'],
		['error', 'La URL es inválida o falla la descarga del recurso. El contenido alternativo puede seguir disponible.']
	],
	script: [
		['load', 'El navegador cargó y procesó un script externo. El evento no garantiza que el código esté libre de excepciones.'],
		['error', 'Falla la carga del script o la resolución de su grafo de módulos. Las excepciones al ejecutar el código se notifican por separado.']
	],
	select: [
		['input', 'Cambia la selección por interacción de la persona usuaria. Asignar value desde JavaScript no lo dispara.'],
		['change', 'Se confirma una nueva selección. Si el control admite varias opciones, consulta selectedOptions.'],
		['invalid', 'El selector no pasa una comprobación de restricciones, por ejemplo, al dejarlo sin elección cuando es obligatorio. El evento no burbujea.']
	],
	slot: [
		['slotchange', 'Cambia qué nodos están asignados al slot. Se propaga dentro del árbol de sombra y no se dispara por editar el texto de un nodo asignado.']
	],
	source: [
		['error', 'Dentro de audio o video, el navegador no pudo usar esta fuente y puede probar la siguiente. Para picture escucha error en img.']
	],
	summary: [
		['click', 'Al activar el primer summary de un details, la acción predeterminada alterna el estado abierto. Para observar el nuevo estado, escucha toggle en details.']
	],
	textarea: [
		['beforeinput', 'Una edición está a punto de afectar el texto. Consulta inputType para identificar la operación cuando esté disponible.'],
		['input', 'La persona edita el texto. Úsalo para actualizar un contador de caracteres mientras escribe.'],
		['change', 'El valor editado se confirma, normalmente al perder el foco tras un cambio.'],
		['invalid', 'El contenido incumple una restricción, como required. El evento no burbujea.'],
		['select', 'Se selecciona texto. Consulta selectionStart y selectionEnd para conocer el tramo.'],
		['selectionchange', 'Cambia la selección, su dirección o la ubicación del cursor. Es útil para actualizar una barra de edición al mover el cursor.']
	],
	track: [
		['load', 'Se terminó de cargar y procesar el archivo de la pista de texto.'],
		['error', 'No se pudo cargar o procesar el archivo de la pista de texto.'],
		['cuechange', 'Cambia el conjunto de fragmentos temporizados activos. Consulta elemento.track.activeCues para leerlos.']
	],
	video: [
		...mediaEvents,
		['resize', 'Cambian videoWidth o videoHeight, las dimensiones intrínsecas del video.'],
		['enterpictureinpicture', 'El video entra en una ventana flotante en navegadores compatibles con esta API.'],
		['leavepictureinpicture', 'El video sale de la ventana flotante en navegadores compatibles con esta API.']
	]
};
