import { htmlNote as note } from './define.js';

export const formsAndTablesNotes = [
	note('caption', 'Tablas', 'Da un título a una tabla.',
		'Colócalo como primer hijo de table para indicar de qué tratan los datos.',
		`<table>
  <caption>Cupos disponibles por turno</caption>
  <tr><th scope="row">Mañana</th><td>12</td></tr>
</table>`, 'tables.html#the-caption-element'),
	note('col', 'Tablas', 'Representa una o más columnas dentro de un grupo.',
		'Úsalo dentro de colgroup si alguna columna necesita un ancho o fondo común. El elemento no envuelve las celdas.',
		`<table>
  <colgroup>
    <col>
    <col style="width: 8rem">
  </colgroup>
  <tr><th scope="col">Producto</th><th scope="col">Precio</th></tr>
  <tr><td>Cuaderno</td><td>$5</td></tr>
</table>`, 'tables.html#the-col-element', 'contextual'),
	note('colgroup', 'Tablas', 'Define un grupo de columnas de una tabla.',
		'Ponlo después de caption y antes de las filas. Usa span para agrupar columnas consecutivas o agrega elementos col para describirlas por separado.',
		`<table>
  <caption>Lecturas por mes</caption>
  <colgroup span="2" style="background-color: #dbeafe"></colgroup>
  <tr><th scope="col">Enero</th><th scope="col">Febrero</th></tr>
  <tr><td>4</td><td>6</td></tr>
</table>`, 'tables.html#the-colgroup-element', 'contextual'),
	note('datalist', 'Formularios', 'Ofrece valores sugeridos para un campo input.',
		'Vincula el atributo list del campo al id del datalist. El usuario puede escribir otro valor. Usa select si debe escoger de una lista cerrada.',
		`<label for="ciudad">Ciudad</label>
<input id="ciudad" name="ciudad" list="ciudades">
<datalist id="ciudades">
  <option value="Panamá"></option>
  <option value="David"></option>
</datalist>`, 'form-elements.html#the-datalist-element', 'contextual'),
	note('dialog', 'Interacción', 'Representa un cuadro de diálogo.',
		'Usa showModal() si la tarea requiere pausar la interacción con el resto de la página. Identifica el diálogo y ofrece una forma de cerrarlo.',
		`<button id="abrir" type="button">Ver ayuda</button>
<dialog id="ayuda" aria-labelledby="titulo-ayuda">
  <h2 id="titulo-ayuda">Ayuda</h2>
  <p>Puedes guardar el documento y editarlo después.</p>
  <form method="dialog">
    <button type="submit">Cerrar</button>
  </form>
</dialog>
<script>
  const dialogo = document.querySelector('#ayuda');
  document.querySelector('#abrir').addEventListener('click', () => {
    dialogo.showModal();
  });
</script>`, 'interactive-elements.html#the-dialog-element', 'contextual'),
	note('fieldset', 'Formularios', 'Agrupa controles de formulario relacionados.',
		'Úsalo cuando varios campos comparten un propósito. Incluye un legend que describa al grupo.',
		`<fieldset>
  <legend>Dirección de envío</legend>
  <label for="calle">Calle</label>
  <input id="calle" name="calle" autocomplete="address-line1">
  <label for="postal">Código postal</label>
  <input id="postal" name="postal" autocomplete="postal-code">
</fieldset>`, 'form-elements.html#the-fieldset-element'),
	note('legend', 'Formularios', 'Identifica un grupo de controles dentro de fieldset.',
		'Ponlo al inicio del fieldset y úsalo para aportar el contexto que comparten los controles. Conserva las etiquetas individuales.',
		`<fieldset>
  <legend>Formato de descarga</legend>
  <label><input type="radio" name="formato" value="csv"> CSV</label>
  <label><input type="radio" name="formato" value="json"> JSON</label>
</fieldset>`, 'form-elements.html#the-legend-element'),
	note('menu', 'Listas', 'Representa una lista de comandos.',
		'Úsalo para agrupar acciones, por ejemplo en una barra de herramientas. Coloca los botones dentro de li y conecta sus acciones según la aplicación.',
		`<menu>
  <li><button type="button">Copiar</button></li>
  <li><button type="button">Pegar</button></li>
</menu>`, 'grouping-content.html#the-menu-element', 'contextual'),
	note('meter', 'Formularios', 'Muestra una medida dentro de un intervalo conocido.',
		'Declara min, max y value y dale un nombre accesible. Para el avance de una tarea, usa progress.',
		`<label for="espacio">Espacio usado</label>
<meter id="espacio" min="0" max="100" value="62">62 %</meter>`, 'form-elements.html#the-meter-element', 'contextual'),
	note('optgroup', 'Formularios', 'Agrupa opciones relacionadas dentro de un select.',
		'Usa label para mostrar el nombre de cada grupo. Agrega option como hijos seleccionables.',
		`<label for="archivo">Formato de archivo</label>
<select id="archivo" name="archivo">
  <optgroup label="Texto">
    <option value="txt">Texto plano</option>
    <option value="md">Markdown</option>
  </optgroup>
  <optgroup label="Datos">
    <option value="json">JSON</option>
    <option value="csv">CSV</option>
  </optgroup>
</select>`, 'form-elements.html#the-optgroup-element', 'contextual'),
	note('option', 'Formularios', 'Define una opción para select, optgroup o datalist.',
		'En un select, declara value para indicar qué dato se envía con el formulario. Usa un texto visible que identifique la elección.',
		`<label for="tema">Tema</label>
<select id="tema" name="tema">
  <option value="system">Automático</option>
  <option value="dark">Oscuro</option>
</select>`, 'form-elements.html#the-option-element'),
	note('output', 'Formularios', 'Presenta el resultado de un cálculo o una acción.',
		'Relaciona los campos que intervienen mediante sus identificadores en for. Actualiza value mediante JavaScript cuando cambie el cálculo.',
		`<label for="unidades">Unidades a $6</label>
<input id="unidades" type="number" min="0" value="1">
<label for="total">Total en dólares</label>
<output id="total" for="unidades">6</output>
<script>
  const unidades = document.querySelector('#unidades');
  const total = document.querySelector('#total');
  unidades.addEventListener('input', () => {
    total.value = String((unidades.valueAsNumber || 0) * 6);
  });
</script>`, 'form-elements.html#the-output-element', 'contextual'),
	note('progress', 'Formularios', 'Indica cuánto ha avanzado una tarea.',
		'Usa value y max cuando conoces el avance y el total. Omite value para indicar que hay trabajo en curso sin un avance medible.',
		`<label for="descarga">Descarga del archivo</label>
<progress id="descarga" value="35" max="100">35 %</progress>`, 'form-elements.html#the-progress-element', 'contextual'),
	note('select', 'Formularios', 'Permite elegir entre varias opciones predefinidas.',
		'Asócialo con label, añade option para cada elección y declara name si necesitas enviar el valor.',
		`<label for="idioma">Idioma</label>
<select id="idioma" name="idioma">
  <option value="es">Español</option>
  <option value="en">Inglés</option>
</select>`, 'form-elements.html#the-select-element'),
	note('selectedcontent', 'Formularios', 'Muestra una copia del contenido de la opción elegida en un select personalizable.',
		'Colócalo dentro del botón que va al inicio de un select de una sola selección. Comprueba la compatibilidad y conserva nombres de opción comprensibles para cuando se muestre como un select tradicional.',
		`<!doctype html>
<html lang="es">
<meta charset="utf-8">
<title>Selector de color</title>
<style>
  #color,
  #color::picker(select) {
    appearance: base-select;
  }
</style>
<label for="color">Color</label>
<select id="color" name="color">
  <button><selectedcontent></selectedcontent></button>
  <option value="blue"><span aria-hidden="true">●</span> Azul</option>
  <option value="red"><span aria-hidden="true">●</span> Rojo</option>
</select>
</html>`, 'form-elements.html#the-selectedcontent-element', 'contextual'),
	note('slot', 'Scripts y componentes', 'Reserva un lugar para contenido externo dentro de un árbol de sombra.',
		'Declara name en el slot y usa el mismo nombre en el atributo slot de los hijos del host. El contenido interno del slot se muestra si no recibe contenido asignado.',
		`<div>
  <template shadowrootmode="open">
    <header><slot name="titulo">Sin título</slot></header>
  </template>
  <h2 slot="titulo">Cambios recientes</h2>
</div>`, 'scripting.html#the-slot-element', 'contextual'),
	note('summary', 'Interacción', 'Etiqueta el control que abre o cierra un details.',
		'Ponlo como primer hijo de details. Escribe una etiqueta que se entienda con el contenido plegado.',
		`<details>
  <summary>Ver atajos de teclado</summary>
  <p>Pulsa <kbd>Esc</kbd> para cerrar el diálogo.</p>
</details>`, 'interactive-elements.html#the-summary-element'),
	note('tbody', 'Tablas', 'Agrupa las filas con el contenido principal de una tabla.',
		'Declara tbody explícitamente si vas a añadir filas con JavaScript o si quieres separar el cuerpo de los encabezados y totales.',
		`<table>
  <thead>
    <tr><th scope="col">Día</th><th scope="col">Visitas</th></tr>
  </thead>
  <tbody>
    <tr><td>Lunes</td><td>120</td></tr>
    <tr><td>Martes</td><td>144</td></tr>
  </tbody>
</table>`, 'tables.html#the-tbody-element'),
	note('td', 'Tablas', 'Representa una celda de datos en una fila.',
		'Colócala dentro de tr. Usa th si la celda identifica las demás celdas de una fila o columna.',
		`<table>
  <tr><th scope="row">Páginas publicadas</th><td>18</td></tr>
</table>`, 'tables.html#the-td-element'),
	note('template', 'Scripts y componentes', 'Guarda un fragmento HTML que se puede instanciar después.',
		'Clona template.content y añade el fragmento al documento cuando lo necesites. Puedes clonarlo varias veces si el contenido evita identificadores duplicados.',
		`<template id="aviso">
  <p role="status">Documento guardado.</p>
</template>
<div id="mensajes"></div>
<script>
  const plantilla = document.querySelector('#aviso');
  const mensajes = document.querySelector('#mensajes');
  mensajes.append(plantilla.content.cloneNode(true));
</script>`, 'scripting.html#the-template-element', 'contextual'),
	note('textarea', 'Formularios', 'Recoge texto de varias líneas.',
		'Asocia el control con label. Escribe el valor inicial entre las etiquetas y usa rows si quieres ajustar su altura inicial.',
		`<label for="comentario">Comentario</label>
<textarea id="comentario" name="comentario" rows="4"></textarea>`, 'form-elements.html#the-textarea-element'),
	note('tfoot', 'Tablas', 'Agrupa las filas de resumen al pie de una tabla.',
		'Ponlo después del cuerpo para totales, promedios u otros datos que resumen las columnas.',
		`<table>
  <caption>Puntos del equipo</caption>
  <tbody>
    <tr><th scope="row">Ana</th><td>8</td></tr>
    <tr><th scope="row">Luis</th><td>5</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Total</th><td>13</td></tr>
  </tfoot>
</table>`, 'tables.html#the-tfoot-element', 'contextual'),
	note('th', 'Tablas', 'Identifica una fila, columna o grupo dentro de una tabla.',
		'En tablas sencillas, usa scope con row o col para expresar qué datos describe el encabezado.',
		`<table>
  <tr><th scope="col">Ciudad</th><th scope="col">Temperatura</th></tr>
  <tr><td>David</td><td>32 °C</td></tr>
</table>`, 'tables.html#the-th-element'),
	note('thead', 'Tablas', 'Agrupa las filas que contienen los encabezados de una tabla.',
		'Ponlo antes del cuerpo y usa th para las celdas que describen las columnas o filas.',
		`<table>
  <thead>
    <tr><th scope="col">Producto</th><th scope="col">Existencias</th></tr>
  </thead>
  <tbody>
    <tr><td>Libreta</td><td>24</td></tr>
  </tbody>
</table>`, 'tables.html#the-thead-element'),
	note('tr', 'Tablas', 'Representa una fila de una tabla.',
		'Coloca dentro las celdas th o td y agrupa la fila en thead, tbody o tfoot según su función.',
		`<table>
  <tbody>
    <tr><th scope="row">Archivos procesados</th><td>30</td></tr>
  </tbody>
</table>`, 'tables.html#the-tr-element')
];
