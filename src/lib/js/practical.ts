export const jsTips: Record<string, string> = {
	'const-let':
		'Si varios botones se crean dentro de un bucle, declara el índice con let en la cabecera del for. Cada callback conserva el índice de su propia iteración.',
	'optional-chaining':
		'Para leer una ruta opcional, conserva la cadena continua. En (cliente?.dirección).ciudad, los paréntesis terminan la protección y la lectura de ciudad puede lanzar un TypeError.',
	'nullish-coalescing':
		'Usa cache[id] ??= cargar(id) para calcular un valor solo cuando la entrada está ausente. Si cargar devuelve null, el siguiente acceso volverá a ejecutarla.',
	destructuring:
		'Desestructura con alias al combinar registros. const { id: orderId } = pedido mantiene claro qué identificador tienes en cada variable.',
	'array-map':
		'Envuelve parseInt en una flecha, texto => parseInt(texto, 10). Si pasas parseInt directamente, map le entrega el índice como segundo argumento y este se interpreta como la base.',
	'array-filter':
		'Para quitar solo valores ausentes, usa valor => valor != null. El atajo filter(Boolean) también elimina ceros, cadenas vacías y el valor false.',
	'array-find':
		'Si buscas muchas veces por el mismo identificador en un catálogo estable, crea un Map por id una vez. Así evitas recorrer el catálogo de nuevo con cada búsqueda.',
	set:
		'Para deduplicar objetos de una API, guarda los identificadores que ya viste en un Set mientras recorres la respuesta. Obtendrás la primera aparición de cada id aunque los objetos sean instancias distintas.',
	'async-await':
		'En una función async, usa return await dentro de try si el catch local debe capturar el rechazo. Con return promesa, el rechazo se produce después de que el flujo sale del bloque.',
	'promise-all':
		'Si una petición fallida vuelve inútiles las demás, pásales la misma señal de aborto y cancélala en el catch. El rechazo de Promise.all por sí solo deja las otras peticiones en marcha.',
	esm:
		'Una importación con nombre sigue viendo las reasignaciones del módulo de origen. Si aparece un ReferenceError al arrancar, revisa si una dependencia circular lee una exportación antes de inicializarla.',
	substr:
		'Al migrar substr, incluye casos de prueba con un inicio negativo, una longitud negativa y una longitud omitida. Por ejemplo, substr(-3, 2) sobre “abcdef” devuelve “de”, igual que slice(-3, -1).',
	'global-this':
		'En código que corre en servidor y navegador, comprueba typeof globalThis.document antes de consultar el DOM. El objeto global existe en ambos entornos y sus propiedades disponibles pueden variar.',
	infinity:
		'Si usas Infinity como marcador de distancia en un algoritmo, representa ese estado explícitamente antes de serializar. JSON.stringify convierte tanto Infinity como -Infinity en null.',
	nan:
		'Valida las lecturas antes de acumularlas. Una sola medición NaN convierte en NaN la suma y hace más difícil localizar cuál entrada falló.',
	undefined:
		'Combina Object.hasOwn(registro, clave) con la lectura del valor si necesitas distinguir entre una clave ausente y una clave presente cuyo valor es undefined.',
	eval:
		'Si una expresión guardada forma parte de un formato que controlas, tradúcela a un conjunto explícito de operaciones admitidas. Los errores pueden indicar el operador inválido y la posición en la expresión.',
	'is-finite':
		'Si mantienes un formulario que usa isFinite, prueba espacios y cadenas vacías. La coerción convierte ambos casos en cero y la comprobación los acepta.',
	'is-nan':
		'Al depurar una validación con isNaN(), compara el resultado para un campo vacío y para uno con letras. El primero se convierte en cero y pasa como numérico.',
	'parse-float':
		'Si el campo exige cifras decimales, comprueba también Number.isFinite tras parseFloat. La cadena “Infinity” produce Infinity y pasa una comprobación que solo descarte NaN.',
	'parse-int':
		'Para truncar un Number, usa Math.trunc. parseInt convierte primero a texto y un número escrito en notación científica, como 1e21, puede terminar convertido en 1.',
	'decode-uri':
		'Para inspeccionar una URL en un registro, conserva a la vez la versión original y la legible. Volver a codificar la versión legible puede cambiar los escapes reservados que decodeURI conservó.',
	'decode-uri-component':
		'Si lees parámetros generados por un formulario, usa URLSearchParams. Esta API interpreta + como espacio en la consulta y decodeURIComponent deja el signo + intacto.',
	'encode-uri':
		'Si la URL ya contiene secuencias como %20, usa URL para analizarla antes de modificarla. Pasar de nuevo toda la cadena por encodeURI convertiría %20 en %2520.',
	'encode-uri-component':
		'Para un parámetro de consulta, pásale el valor original a URLSearchParams.set. Si lo codificaste antes, el carácter % se volverá a codificar al serializar.',
	'aggregate-error':
		'Al informar fallos de Promise.any, recorre error.errors junto con la lista original de fuentes. Los rechazos conservan el orden de entrada, incluso si llegan en otro orden.',
	array:
		'Si necesitas inicializar cada posición con un objeto diferente, usa Array.from({ length }, () => ({})). fill({}) asigna la misma referencia a todas las posiciones.',
	'array-buffer':
		'Antes de transferir un buffer a un worker, guarda los metadatos que necesites por separado. Una transferencia desvincula el ArrayBuffer original y sus vistas dejan de servir para leer esos bytes.',
	'async-disposable-stack':
		'Registra cada cierre inmediatamente después de adquirir su recurso. Si la siguiente apertura falla, disposeAsync todavía libera lo que alcanzaste a abrir.',
	bigint:
		'Para serializar un identificador BigInt como JSON, conviértelo a cadena antes de enviarlo. Restáuralo con BigInt(texto) al leer el campo para conservar todos los dígitos.',
	bigint64array:
		'Valida el rango con BigInt.asIntN(64, valor) === valor si perder bits sería un fallo. Una escritura fuera de rango se ajusta a 64 bits sin lanzar un error.',
	biguint64array:
		'Comprueba que un contador es mayor o igual a 0n antes de guardarlo. Escribir -1n en la vista lo convierte en el entero sin signo máximo de 64 bits.',
	boolean:
		'Para leer un indicador booleano de una URL, compara el valor recibido con “true” después de definir cómo tratar la ausencia. Boolean("false") devuelve true porque la cadena contiene texto.',
	'data-view':
		'Al leer un encabezado empaquetado, puedes usar getUint32 con un desplazamiento impar. DataView permite acceder a un campo de varios bytes sin exigir alineación.',
	date:
		'Si un formulario solo pide una fecha de calendario, conserva YYYY-MM-DD hasta que tengas una hora y una zona definidas. new Date con ese formato representa medianoche UTC y puede mostrar el día anterior en hora local.',
	'disposable-stack':
		'Al crear un recurso con una función de cierre que recibe el objeto, registra stack.adopt(recurso, cerrar). Puedes pasar el recurso enseguida al resto del código porque adopt lo devuelve.',
	error:
		'Identifica los fallos que la interfaz debe manejar con una clase o un código estable. Reserva message para describir el problema sin acoplar el flujo a cambios de redacción.',
	'eval-error':
		'Si una dependencia heredada reporta EvalError, conserva el objeto original como cause al envolverlo. Los errores de tu aplicación pueden usar un tipo que identifique la operación afectada.',
	'finalization-registry':
		'Pasa un id o una cadena como valor retenido. Si registras un objeto auxiliar que referencia al objetivo, el propio registro puede impedir que el objetivo sea recolectado.',
	float16array:
		'Para medir el error de cuantización de un archivo de media precisión, escribe una muestra real en Float16Array y compara lo leído con el original antes de decidir cuántos decimales mostrar.',
	float32array:
		'Usa Math.fround(valor) para reproducir en una prueba el redondeo de una escritura en Float32Array sin reservar un buffer.',
	float64array:
		'Para tomar un tramo de muestras sin copiarlo, usa subarray y conserva sus byteOffset y byteLength. Enviar únicamente vista.buffer incluiría también los bytes del resto de las muestras.',
	function:
		'Si necesitas compartir configuración con una función creada desde texto controlado, pásala como argumento. Una función construida con new Function se ejecuta en el ámbito global y no captura variables locales.',
	int8array:
		'Al inspeccionar un volcado hexadecimal de muestras con signo, usa una vista Uint8Array sobre el mismo rango del buffer. Una muestra -1 se verá como el byte 0xff sin alterar los datos.',
	int16array:
		'Para normalizar una muestra PCM con signo a punto flotante, dividir por 32768 conserva el mínimo como −1. En esta escala, el máximo positivo queda ligeramente por debajo de 1.',
	int32array:
		'Usa Int32Array.BYTES_PER_ELEMENT al calcular desplazamientos dentro de un buffer. Así puedes distinguir el índice de la muestra del número de bytes que debes saltar.',
	iterator:
		'Si necesitas recorrer varias veces una secuencia, crea un iterador nuevo con una función fábrica. Métodos como take() y toArray() avanzan el iterador que reciben.',
	map:
		'Para mover una entrada al final de un Map, elimínala antes de volver a insertarla. Actualizarla con set mantiene su posición original.',
	number:
		'Valida los identificadores numéricos con Number.isSafeInteger. Si el origen acepta enteros más grandes, recibe los dígitos como cadena para evitar que el redondeo ocurra al interpretar el JSON.',
	object:
		'Combina Object.getOwnPropertyDescriptor y Object.defineProperty para copiar una propiedad conservando su getter y sus atributos. Copiarla con spread lee el getter y guarda su resultado como un valor.',
	promise:
		'Deja síncrono el ejecutor de new Promise. Si lo declaras async, un rechazo de su promesa interna puede quedar sin manejar y la promesa que construiste puede seguir pendiente.',
	proxy:
		'Si un método del objeto usa campos privados, prueba su llamada a través del proxy. El this puede ser el proxy y fallar la comprobación de acceso al campo privado.',
	'range-error':
		'Si llega un RangeError al construir un array, registra el valor y su tipo antes de la llamada. Un tamaño numérico fraccionario o negativo es inválido, mientras que una cadena se interpreta como un elemento.',
	'reference-error':
		'Si typeof lanza un ReferenceError, busca una declaración let, const o class del mismo nombre en el bloque. Incluso typeof falla durante la zona previa a su inicialización.',
	regexp:
		'Para validar cada elemento con el mismo patrón, omite las banderas g e y. Con cualquiera de ellas, test modifica lastIndex y dos llamadas sobre el mismo texto pueden devolver resultados distintos.',
	'shared-array-buffer':
		'Al enviar memoria compartida con postMessage a un worker, omite el SharedArrayBuffer de la lista de transferencia. El worker recibe otro objeto que apunta a los mismos bytes.',
	string:
		'Usa String(valor) para imprimir un símbolo durante la depuración. Una interpolación como una plantilla con ese símbolo lanza TypeError.',
	'suppressed-error':
		'Si varias acciones de cierre fallan en una pila de recursos, recorre la cadena suppressed además de leer error. Cada nivel puede conservar otro fallo que se perdería si registras solo el mensaje exterior.',
	symbol:
		'Usa Symbol.for("app.cache") si distintos módulos del mismo agente deben recuperar la misma clave registrada. Dos llamadas a Symbol("app.cache") generan claves distintas.',
	'syntax-error':
		'Si el código fuente de un módulo contiene un error de sintaxis, el propio módulo no llega a ejecutarse. Para manejar un módulo opcional inválido, captura el rechazo de import() desde el módulo que lo carga.',
	'type-error':
		'Si un método lanza TypeError al pasarlo como callback, vuelve a llamarlo mediante una flecha como () => objeto.metodo(). Así conservas el receptor que el método espera en this.',
	uint8array:
		'Usa TextEncoder para convertir texto a bytes UTF-8. Guardar los resultados de charCodeAt en Uint8Array corta las unidades de código a 8 bits y corrompe texto fuera de ese rango.',
	uint8clampedarray:
		'Si ajustas brillo sobre canales de color, guarda los cálculos intermedios en variables Number. Cada escritura en la vista redondea y satura, lo que puede perder detalle entre dos operaciones.',
	uint16array:
		'Si usas 65535 como marcador de ausencia, exclúyelo de los identificadores válidos antes de asignar. La vista lo almacenará igual que cualquier otro valor de su rango.',
	uint32array:
		'Si una operación bit a bit produce un Number negativo al activar el bit más alto, prueba resultado >>> 0. Obtendrás la representación sin signo que coincide con lo que lees de la vista.',
	'uri-error':
		'Al validar una entrada codificada, prueba también una secuencia UTF-8 incompleta como %E2%82. Cada escape parece bien formado por separado, pero la decodificación completa lanza URIError.',
	'weak-map':
		'Guarda en un WeakMap el resultado de un cálculo asociado a cada objeto inmutable. Si el objeto puede mutar, invalida su entrada cuando cambien los datos que usa el cálculo.',
	'weak-ref':
		'Después de deref(), guarda el objeto en una variable local si lo necesitas también después de un await. Esa referencia mantiene disponible el objeto mientras el código lo siga usando.',
	'weak-set':
		'Para detectar ciclos durante un recorrido recursivo, marca el nodo al entrar y elimínalo en finally al salir. Un nodo compartido por dos ramas se puede visitar otra vez sin confundirlo con un ciclo.',
	atomics:
		'Para cambiar un estado compartido solo si todavía tiene el valor esperado, usa Atomics.compareExchange. El valor devuelto te indica qué había en la posición antes de la operación.',
	json:
		'Prueba un viaje de ida y vuelta antes de usar JSON.stringify como mecanismo de copia. Las propiedades con undefined se omiten y una Date se recupera como cadena.',
	math:
		'Usa Math.hypot(dx, dy) para calcular una distancia. Evita el desbordamiento intermedio que puede ocurrir al calcular primero dx * dx y dy * dy.',
	reflect:
		'Si necesitas quitar una propiedad solo cuando el objeto lo permita, usa Reflect.deleteProperty y comprueba su booleano. Devuelve false para una propiedad propia no configurable, que sigue presente.',
	'template-literals':
		'Si escribes una plantilla en varias líneas para un mensaje, prueba el resultado con JSON.stringify. Los saltos de línea y la sangría forman parte de la cadena y pueden aparecer en el mensaje.',
	'arrow-functions':
		'Cuando una flecha devuelve un objeto directamente, rodea el literal con paréntesis, como item => ({ id: item.id }). Las llaves solas se interpretan como un bloque de instrucciones.',
	'spread-array':
		'Si una posición ausente importa, comprueba el efecto antes de copiar un array disperso. El spread rellena los huecos con undefined, mientras que slice conserva los huecos ordinarios.',
	'spread-object':
		'Al combinar valores predeterminados con opciones de un formulario, filtra las entradas undefined si deben conservar el valor anterior. Una propiedad presente con undefined también sobrescribe la que precede.',
	'strict-equality':
		'Usa Object.is si una prueba numérica necesita distinguir 0 de -0. La comparación estricta considera iguales ambos ceros, aunque su recíproco tiene distinto signo.',
	'if-else':
		'En una función que procesa formularios, devuelve los errores de validación al principio. Esto deja el guardado en el nivel principal y facilita comprobar que solo se alcanza con datos válidos.',
	switch:
		'Si dos casos declaran una constante con el mismo nombre, envuelve cada caso en su propio bloque con llaves. Las etiquetas case no crean un ámbito léxico separado.',
	'for-of':
		'Si necesitas el índice y el valor sin mantener un contador, recorre array.entries() y desestructura [índice, valor] en la cabecera del for.',
	'for-in':
		'Si vas a agregar o borrar claves mientras las recorres, captura primero Object.keys(objeto). Tendrás una lista de claves definida antes de empezar las modificaciones.',
	while:
		'En un bucle de paginación, comprueba si el cursor siguiente repite uno ya visto o establece un límite de páginas. Una respuesta defectuosa podría mantener verdadera la condición indefinidamente.',
	'try-catch-finally':
		'Evita devolver un valor desde finally si quieres conservar el resultado del trabajo. Ese return sustituye tanto un resultado exitoso como una excepción pendiente.',
	class:
		'Si un método va a un listener y usa this, enlázalo una vez con bind y guarda esa función. Puedes usar la misma referencia para registrar y retirar el listener.',
	generators:
		'Si el generador abre un recurso antes de hacer yield, ciérralo en finally. Salir con break de un for…of que consume el generador ejecuta ese cierre.',
	'array-reduce':
		'Con un array grande, evita reconstruir un acumulador de objetos con spread en cada paso. Puedes actualizar un acumulador creado para el reduce o usar un Map para registrar cada clave.',
	'array-some':
		'Para una comprobación asíncrona, usa for…of con await y termina cuando encuentres una coincidencia. some(async …) interpreta la promesa devuelta como un valor verdadero.',
	'array-every':
		'Para validar cada posición de un array disperso, conviértelo primero en uno explícito con Array.from. every omite los huecos, por lo que podrían quedar posiciones sin validar.',
	'array-includes':
		'Si comparas una lista de objetos con una respuesta recién deserializada, busca por id con some. Dos objetos con las mismas propiedades pueden tener identidades diferentes.',
	'array-flat-map':
		'Puedes producir filas de una tabla y sus filas de detalle en una sola pasada. Devuelve [fila, detalle] para los elementos expandidos y [fila] para los demás.',
	'array-sort':
		'Si varios elementos pueden empatar, retorna 0 cuando sus claves sean iguales o añade un desempate explícito. Un comparador que devuelve 1 en los empates rompe la simetría del orden.',
	'array-to-sorted':
		'Si ordenas registros para mostrarlos y después vas a editarlos, recuerda que el nuevo array conserva las referencias a los mismos objetos. Copia el registro que cambies si necesitas preservar el estado anterior.',
	'array-is-array':
		'Comprueba también el tipo de los elementos al validar datos de una API. Array.isArray(["css", 7]) devuelve true, aunque la lista no sea de texto.',
	'object-has-own':
		'Úsalo al decidir si un parche solicita modificar un campo. Una clave presente cuyo valor es null puede significar “borrar el dato”, mientras que omitir la clave conserva el valor.',
	'object-entries':
		'Si el orden de inserción importa para claves como "10" y "2", guarda los datos en un Map desde el principio. Object.entries enumera las claves que son índices de array en orden numérico.',
	'object-from-entries':
		'Si conviertes un Map con claves numéricas a un objeto, comprueba posibles colisiones. Las claves 1 y "1" se convierten en la misma propiedad.',
	'object-group-by':
		'Al mostrar una categoría que puede quedar vacía, lee grupos[categoría] ?? []. El método solo crea claves para categorías presentes en la entrada.',
	'map-group-by':
		'Si tus registros llegaron de JSON, agrúpalos por un id estable cuando varios objetos describen la misma entidad. Agrupar por el objeto completo crearía un grupo por cada instancia.',
	'set-intersection':
		'Si el orden de presentación debe seguir una lista específica, filtra esa lista con intersección.has(valor). Entre dos Set, intersection toma el orden del más pequeño y usa el del receptor en un empate.',
	'string-includes':
		'Si una consulta vacía debe mostrar un estado inicial, comprueba primero consulta.trim(). includes("") devuelve true para cualquier cadena.',
	'string-slice':
		'Para limitar un texto visible sin partir un emoji compuesto, cuenta grafemas con Intl.Segmenter antes de cortarlo. Los índices de slice cuentan unidades UTF-16.',
	'string-split':
		'Si usas una expresión regular con grupos de captura, split también coloca los fragmentos capturados en el resultado. Usa (?:…) si quieres agrupar el patrón sin devolver el separador.',
	'string-replace-all':
		'Si el reemplazo viene de un campo editable, pásalo como función que devuelve ese texto. Así secuencias como $& se insertan literalmente en lugar de expandirse a la coincidencia.',
	'promise-all-settled':
		'Conserva el id de cada tarea al lado de su posición original. Como el resultado mantiene ese orden, puedes mostrar qué tareas fallaron y reintentar solo esas.',
	'promise-any':
		'Si las alternativas son peticiones fetch, convierte las respuestas con !response.ok en rechazos antes de pasarlas a Promise.any. De lo contrario, una respuesta HTTP 404 puede ganar.',
	'promise-race':
		'Si agregas un temporizador para imponer un plazo, límpialo cuando termine la carrera y conecta una señal de aborto a la tarea si también necesitas detenerla al vencer el plazo.',
	'promise-finally':
		'Si limpiar requiere una promesa, devuélvela desde finally para que la cadena espere. Si solo la inicias, el siguiente paso podría ejecutarse antes de que termine la limpieza.',
	'dynamic-import':
		'En una selección de vistas diferidas, asocia cada clave permitida a una función como () => import("./calendario.js"). Las rutas literales permiten que el empaquetador identifique las dependencias.',
	'number-is-finite':
		'En un cálculo de porcentajes, valida el resultado además de los operandos. Dos números finitos pueden producir Infinity al dividir por cero o NaN al dividir cero entre cero.',
	'number-is-nan':
		'Si un campo es obligatorio, detecta primero que contiene texto después de trim. Number transforma un campo vacío en cero, así que Number.isNaN no detectaría esa omisión.',
	'query-selector':
		'Construye selectores de id a partir de datos con "#" + CSS.escape(id). Un id válido en HTML puede tener caracteres que cambiarían el significado del selector CSS.',
	'query-selector-all':
		'Para encontrar solo los hijos directos de un panel, usa panel.querySelectorAll(":scope > .fila"). Esa consulta excluye coincidencias en niveles más profundos.',
	'text-content':
		'Para actualizar un mensaje anunciado por lectores de pantalla, deja un elemento con role="status" en el DOM y cambia su textContent cuando termine la acción. Mantén los controles interactivos fuera de ese nodo.',
	'class-list':
		'Si necesitas sincronizar aria-expanded con una clase, usa el booleano que devuelve classList.toggle. Ese resultado indica si la clase quedó presente.',
	'add-event-listener':
		'Para observar touchmove sin bloquear el desplazamiento, registra el listener con { passive: true }. Si tu gesto personalizado requiere preventDefault(), registra ese listener con { passive: false }.',
	closest:
		'En un listener delegado, comprueba contenedor.contains(control) después de closest. El método puede seguir subiendo más allá del contenedor y encontrar una coincidencia ajena a sus controles.',
	fetch:
		'Si una operación devuelve 204 después de guardar, omite response.json() para ese estado. La respuesta puede ser exitosa y carecer de un cuerpo JSON que analizar.',
	'abort-controller':
		'Si tu propia función recibe una señal, comprueba signal.throwIfAborted() antes de iniciar el trabajo. Después escucha abort con { once: true } y retira el listener si la operación termina primero.',
	url:
		'Comprueba la barra final de la base al resolver rutas. Con new URL("ficha", "https://ejemplo.test/notas"), ficha reemplaza notas. Una base terminada en /notas/ la añade dentro de esa ruta.',
	'url-search-params':
		'Para leer los parámetros de una URL completa, usa new URL(dirección).searchParams. Pasar la dirección entera a URLSearchParams hace que parte de ella se interprete como nombre de parámetro.',
	'form-data':
		'Si el formulario tiene botones con distintos name o value, pasa event.submitter como segundo argumento a FormData(form, event.submitter) en el listener de submit. Así incluyes el botón que inició el envío.',
	'local-storage':
		'Para sincronizar una preferencia entre pestañas, escucha storage en window y comprueba la clave y storageArea. La pestaña que guardó el cambio debe actualizarse directamente.',
	'intl-collator':
		'Para comparar términos de búsqueda, usa usage: "search" con sensitivity: "base" y comprueba compare(a, b) === 0. El idioma determina qué variantes de mayúsculas y acentos se consideran equivalentes.',
	'intl-datetimeformat':
		'Para mostrar el inicio y el fin de un evento, usa formatRange(inicio, fin) con el mismo formateador. Así el idioma decide cómo abreviar partes repetidas como la fecha o el mes.',
	'intl-displaynames':
		'Para detectar nombres que faltan en el idioma de la interfaz, usa fallback: "none". of puede devolver undefined para un código bien formado sin nombre disponible.',
	'intl-durationformat':
		'Convierte los segundos totales a las unidades deseadas antes de formatear. Por ejemplo, pasa { minutes: 1, seconds: 30 } si quieres mostrar 90 segundos como un minuto y medio.',
	'intl-listformat':
		'Usa formatToParts si cada entrada debe ser un enlace. Convierte las partes element en enlaces y conserva como texto las partes literal que genera el idioma.',
	'intl-locale':
		'Para saber si el usuario eligió una región explícita, consulta locale.region antes de maximize(). La región añadida por maximize() es una inferencia del entorno.',
	'intl-numberformat':
		'Para presentar un porcentaje, pasa una proporción como 0.15 para mostrar 15 %. Si la API ya envía el porcentaje como 15, divide entre 100 al preparar el valor.',
	'intl-pluralrules':
		'Si muestras una cifra redondeada, ajusta las opciones de dígitos del selector de plural para que coincidan con las del formateador. La categoría depende del número redondeado que procesa PluralRules.',
	'intl-relativetimeformat':
		'Para un mensaje que use “ayer”, calcula la diferencia entre fechas del calendario en la zona de la interfaz. Una publicación de las 23:50 puede ser de ayer aunque solo hayan pasado 20 minutos.',
	'intl-segmenter':
		'Con granularity: "word", filtra por isWordLike antes de contar palabras. Los resultados también incluyen segmentos de espacios y puntuación.',
	'intl-get-canonical-locales':
		'Si importas etiquetas de un sistema que usa es_PA, corrige ese separador en la entrada antes de normalizar. Intl.getCanonicalLocales espera etiquetas como es-PA.',
	'intl-supported-values-of':
		'Para poblar un selector de zonas horarias, guarda el identificador y genera aparte la etiqueta visible. Si recuperas un alias guardado, prueba construir un DateTimeFormat con ese valor, ya que la lista privilegia identificadores principales.'
};
