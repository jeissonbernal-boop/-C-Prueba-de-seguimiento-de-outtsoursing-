/**
 * ═══════════════════════════════════════════════════════════════════
 *  SEGUIMIENTO DE PERSONAL POR PROYECTO — Google Apps Script
 *  Base de datos: hoja "Personal" del propio Google Sheet
 *  Frontend:      archivo HTML "Index" (Tailwind CDN + google.script.run)
 *
 *  Estructura de la hoja "Personal" (fila 1 = encabezados exactos):
 *    ID | Cliente | Proyecto | Nombre Completo | Ciudad | Correo |
 *    Celular | Insignias Roles Autónomos | Días Vacaciones Pendientes |
 *    Próxima Fecha Medición IPC | Resumen Último Seguimiento |
 *    Comp Empático | Comp Solucionador | Comp Apasionado |
 *    Comp Aprende Continuamente | Comp Movilizador | Comp Desarrolla Equipos |
 *    Comp Asertivo
 *
 *    Las 7 columnas "Comp ..." almacenan una calificación numérica 1-5
 *    (1 = Muy bajo … 5 = Muy alto). Si una celda queda vacía o con un
 *    valor fuera de rango, el frontend la muestra como "Sin evaluar".
 *
 *  Instrucciones de instalación: ver LEEME.md
 * ═══════════════════════════════════════════════════════════════════
 */

var NOMBRE_HOJA = 'Personal';

/* ───────────── Identidad corporativa Ceiba (backend) ─────────────
 * Mismo color que se usa en Index.html (--ceiba-navy). Cambiar aquí
 * el color de encabezado de la hoja "Personal" si se ajusta la paleta. */
var COLOR_CEO_HEAD = '#0b2545';

/** Encabezados exactos de la fila 1 de la hoja "Personal". */
var ENCABEZADOS = [
  'ID',
  'Cliente',
  'Proyecto',
  'Nombre Completo',
  'Ciudad',
  'Correo',
  'Celular',
  'Insignias Roles Autónomos',
  'Días Vacaciones Pendientes',
  'Próxima Fecha Medición IPC',
  'Resumen Último Seguimiento',
  'Comp Empático',
  'Comp Solucionador',
  'Comp Apasionado',
  'Comp Aprende Continuamente',
  'Comp Movilizador',
  'Comp Desarrolla Equipos',
  'Comp Asertivo'
];

/** Columnas de evaluación de competencias (escala 1 a 5). */
var COLUMNAS_COMPETENCIAS = [
  'Comp Empático',
  'Comp Solucionador',
  'Comp Apasionado',
  'Comp Aprende Continuamente',
  'Comp Movilizador',
  'Comp Desarrolla Equipos',
  'Comp Asertivo'
];

/* ───────────────────────── Frontend ───────────────────────── */

/**
 * PRUEBA (temporal): función trivial para verificar que google.script.run
 * comunica con el servidor. No toca hojas ni necesita permisos especiales.
 */
function ping() {
  return 'pong desde el servidor ' + new Date().toISOString();
}

function doGet(e) {
  // Si se abre <URL>/exec?action=prueba, devuelve el JSON de obtenerPersonal()
  // directamente (permite diagnosticar los datos desde el navegador sin abrir la UI).
  if (e && e.parameter && e.parameter.action === 'prueba') {
    return ContentService
      .createTextOutput(JSON.stringify(obtenerPersonal(), null, 2))
      .setMimeType(ContentService.MimeType.JSON);
  }
  // Envolvemos la UI en try/catch: si algo falla al servir el HTML, el
  // usuario ve el error real en pantalla en lugar del mensaje genérico
  // "No se pudo obtener la información de la aplicación".
  try {
    return HtmlService.createHtmlOutputFromFile('Index')
      .setTitle('Seguimiento de Personal por Proyecto')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  } catch (err) {
    return ContentService
      .createTextOutput('ERROR al servir la UI: ' + (err && err.message ? err.message : String(err)))
      .setMimeType(ContentService.MimeType.TEXT);
  }
}

/**
 * PRUEBA (temporal): endpoint que devuelve los datos como JSON plano.
 * Abrir <URL>/exec?action=prueba debe mostrar el JSON de obtenerPersonal().
 * Sirve para confirmar que doGet + la hoja responden correctamente.
 */
function doGetPrueba() {
  var res = obtenerPersonal();
  return ContentService
    .createTextOutput(JSON.stringify(res))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Devuelve { personal: [ ... ] } o { error: '...' }.
 * La app lee las columnas por nombre de encabezado (el orden no importa,
 * pero el texto del encabezado debe ser exacto, con sus tildes).
 * Las fechas de "Próxima Fecha Medición IPC" viajan como objeto Date
 * y el frontend las formatea en español.
 *
 * Sobre las 7 columnas de competencias ("Comp ..."): viajan tal cual
 * se leen en la hoja. Cada persona incluye además el objeto
 * "competencias" con las 7 calificaciones normalizadas:
 *   { 'Comp Empático': 4, ..., _promedio: 4.3, _evaluadas: 6 }
 * donde una celda vacía o fuera de 1-5 se convierte en null
 * ("Sin evaluar") y no participa en el promedio.
 */
function obtenerPersonal() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = ss.getSheetByName(NOMBRE_HOJA);
  if (!hoja) {
    return {
      error: 'No existe la hoja "' + NOMBRE_HOJA + '". Crea la hoja con los encabezados de la fila 1 (ver Datos_Personal.csv) o ejecuta crearHojaConDatos() desde el editor de Apps Script (o el menú "👥 Seguimiento Personal" → "Cargar datos reales").'
    };
  }

  var datos = hoja.getDataRange().getValues();
  if (datos.length < 2) {
    return {
      error: 'La hoja "' + NOMBRE_HOJA + '" existe pero no tiene registros. Pega los datos a partir de la fila 2, o ejecuta crearHojaConDatos() para cargar la información real del equipo.'
    };
  }

  var encabezados = datos[0].map(function (h) { return String(h).trim(); });
  var personal = datos.slice(1)
    .filter(function (f) {
      return f.some(function (c) { return c !== '' && c !== null; });
    })
    .map(function (fila) {
      var persona = {};
      encabezados.forEach(function (h, i) { persona[h] = fila[i]; });
      // Normaliza las 7 competencias: entero 1-5 o null ("Sin evaluar").
      var suma = 0, evaluadas = 0;
      COLUMNAS_COMPETENCIAS.forEach(function (col) {
        var n = parseInt(persona[col], 10);
        if (isNaN(n) || n < 1 || n > 5) { persona[col] = null; return; }
        persona[col] = n;
        suma += n;
        evaluadas++;
      });
      persona['competencias'] = COLUMNAS_COMPETENCIAS.reduce(function (acc, col) {
        acc[col] = persona[col];
        return acc;
      }, {
        _promedio: evaluadas ? Math.round((suma / evaluadas) * 10) / 10 : null,
        _evaluadas: evaluadas
      });
      return persona;
    });

  return { personal: personal };
}

/* ─────────────────── Datos reales del equipo ─────────────────── */

/**
 * PRUEBA DE DIAGNÓSTICO (temporal): ejecuta obtenerPersonal() y registra
 * el resultado exacto en el Log del editor. Permite saber si el backend
 * devuelve datos o un error, independiente del frontend.
 */
function probarLectura() {
  try {
    var res = obtenerPersonal();
    if (res && res.error) {
      Logger.log('RESULTADO: ERROR -> ' + res.error);
    } else if (res && res.personal) {
      Logger.log('RESULTADO: OK -> ' + res.personal.length + ' personas leidas de la hoja Personal.');
      if (res.personal.length > 0) {
        Logger.log('Ejemplo (primera persona): ' + JSON.stringify(res.personal[0]).substring(0, 300));
      }
    } else {
      Logger.log('RESULTADO: RESPUESTA VACIA -> ' + JSON.stringify(res));
    }
  } catch (e) {
    Logger.log('RESULTADO: EXCEPCION -> ' + e.message + ' | pila: ' + (e.stack || '').substring(0, 300));
  }
}

function fechaFija(año, mes, dia) {
  var d = new Date(año, mes - 1, dia);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * 8 personas reales, extraídas de "Informacion equipo .xlsx"
 * (hojas Davibank, Davivienda, Meli, Yalo, actualizado 22/12/2026).
 * Solo quedan las personas que aparecen en el archivo; los demás
 * registros fueron eliminados a petición del usuario (22/12/2026).
 * Datos ausentes en los documentos quedan como "Pendiente"/"Sin registro".
 *
 * Insignias Roles Autónomos = conteo de roles con "Sí" entre:
 * Guardán, Juez, Intérprete, Orquestador, Guardabosques (escala 0-5).
 * El total de insignias del archivo es una fecha; se ignora para ese campo.
 */
function filasReales() {
  var filas = [
    ['P-001', 'Davivienda', 'Davibank', 'Yesid Alberto Orrego Restrepo', 'Pendiente', 'yesid.orrego@ceiba.com.co', '3106054579', 5, 15, fechaFija(2027, 3, 1), 'Pendiente'],
    ['P-003', 'Davivienda', 'Davibank', 'Luis Felipe Martinez Ayala', 'Pendiente', 'luis.martinez@ceiba.com.co', '3005718121', 4, 17, fechaFija(2027, 3, 1), 'Pendiente'],
    ['P-004', 'Davivienda', 'Davibank', 'Johan Steven Capera Peñuela', 'Pendiente', 'johan.capera@ceiba.com.co', '3108541343', 4, 7, fechaFija(2027, 5, 1), 'Pendiente'],
    ['P-012', 'Davivienda', 'Davivienda', 'John Jairo Narváez Tamayo', 'Pendiente', 'john.narvaez@ceiba.com.co', '3115364067', 5, 4, fechaFija(2027, 2, 1),
      'Sprint 14/12/2026: Entregó todo el desarrollo de Empresas Mobile (equipo Empresas Insignia) y quedó finalizando pruebas de un servicio para consumir movimientos de comercios antes de salir de vacaciones. Cumplimiento de trazabilidad ICM al día (vacaciones e insignias). Revisión IPC: se aprueba en enero y el incremento se paga en febrero. Reincorporación: 4 de enero de 2027. Frecuencia de seguimiento pasa a mensual en 2027.'],
    ['P-013', 'Davivienda', 'Davivienda', 'Emanuel Ricardo Sierra Muentes', 'Pendiente', 'emanuel.sierra@ceiba.com.co', '3017768234', 5, 2, fechaFija(2027, 11, 1),
      'Seguimiento 27/11/2026: Revisión de falsa alarma del sistema IPC; última evaluación IPC fue en octubre del año anterior, Jeisson verifica el estado en el sistema. Vacaciones validadas del 18 al 25 de enero (retorno 26 de enero, 6 días) y solicitud de pago de vacaciones en dinero aprobada. Bono navideño CREF vence el 12 de diciembre: revisar redención en Ceiba Coins o responder el correo con copia. La nueva vicepresidencia canceló las horas extra; actualmente corrige defectos en pruebas de producción (3 elementos pendientes).'],
    ['P-014', 'Mercado Libre', 'Meli', 'Jhon Alexander Jaramillo Muñoz', 'Pendiente', 'alexander.jaramillo@ceiba.com.co', '3012129921', 0, 3, 'Sin registro', 'Sin registro'],
    ['P-015', 'Mercado Libre', 'Meli', 'Cristian Camilo Arcila Delgado', 'Pendiente', 'camilo.arcila@ceiba.com.co', '3102930543', 1, 8, 'Sin registro', 'Sin registro'],
    ['P-016', 'Yalo', 'Yalo', 'Carolina Restrepo Rengifo', 'Pendiente', 'carolina.restrepo@ceiba.com.co', '3016413096', 4, 10, 'Sin registro', 'Sin registro']
  ];
  // Columnas 12-18: las 7 competencias (escala 1 a 5). Vacías por defecto
  // ("Sin evaluar"); cárgalas en la hoja o complétalas aquí, p. ej.:
  // fila[11] = 4  →  Comp Empático = 4
  filas.forEach(function (f) { while (f.length < ENCABEZADOS.length) f.push(''); });
  return filas;
}

/**
 * Crea o actualiza la hoja "Personal" (si no existe) con encabezados,
 * los 16 registros reales y formato: encabezado relleno, columnas I y J
 * como número/fecha, ancho de columnas y fila 1 congelada.
 *
 * ATENCIÓN: SIEMPRE sobrescribe el contenido de la hoja con los datos
 * reales de arriba (reemplaza cualquier contenido anterior).
 *
 * Cómo usar: selecciónala en el editor de Apps Script y dale a Ejecutar,
 * o usa el menú "👥 Seguimiento Personal" → "Cargar datos reales".
 */
function crearHojaConDatos() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = ss.getSheetByName(NOMBRE_HOJA) || ss.insertSheet(NOMBRE_HOJA);

  // Limpia el contenido previo para no dejar filas residuales.
  hoja.clearContents();

  hoja.getRange(1, 1, 1, ENCABEZADOS.length).setValues([ENCABEZADOS]);
  var filas = filasReales();
  hoja.getRange(2, 1, filas.length, ENCABEZADOS.length).setValues(filas);

  hoja.getRange(1, 1, 1, ENCABEZADOS.length)
      .setFontWeight('bold')
      .setBackground(COLOR_CEO_HEAD)
      .setFontColor('#ffffff');
  if (hoja.getLastRow() >= 2) {
    hoja.getRange('J2:J' + hoja.getLastRow()).setNumberFormat('dd/mm/yyyy');
    hoja.getRange('H2:I' + hoja.getLastRow()).setNumberFormat('0');
    // Columnas 12-18 (L:R): calificaciones de competencias 1-5.
    hoja.getRange('L2:R' + hoja.getLastRow()).setNumberFormat('0');
  }
  hoja.setColumnWidths(1, 11, 150);
  hoja.setColumnWidth(11, 420);
  hoja.setColumnWidths(12, 7, 90);
  // Validación 1-5 en las columnas de competencias (evita datos inválidos).
  // Se aplica por celda: setDataValidation() puede fallar con rangos
  // grandes en algunos proyectos; celda por celda es infalible.
  if (hoja.getLastRow() >= 2) {
    var regla = SpreadsheetApp.newDataValidation()
      .requireNumberBetween(1, 5)
      .setAllowInvalid(false)
      .setHelpText('Calificación de competencia: 1 (Muy bajo) a 5 (Muy alto)')
      .build();
    var ultimaFila = hoja.getLastRow();
    for (var f = 2; f <= ultimaFila; f++) {
      for (var c = 12; c <= 18; c++) {
        hoja.getRange(f, c).setDataValidation(regla);
      }
    }
  }
  hoja.setFrozenRows(1);
  hoja.autoResizeColumns(1, 7);

  Logger.log('Hoja "' + NOMBRE_HOJA + '" lista con ' + filas.length + ' registros reales.');
  return hoja;
}

/* ───────────────────────── Menú de la hoja ───────────────────────── */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('👥 Seguimiento Personal')
    .addItem('Cargar datos reales', 'crearHojaConDatos')
    .addItem('Abrir Web App', 'abrirWebApp')
    .addToUi();
}

function abrirWebApp() {
  var url = ScriptApp.getService().getUrl();
  SpreadsheetApp.getUi().alert(
    url || 'Aún no hay despliegue. Ve a: Implementar → Nueva implementación → App web.'
  );
}