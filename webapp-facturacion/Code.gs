/**
 * ═══════════════════════════════════════════════════════════════════
 *  SEGUIMIENTO DE FACTURACIÓN — Google Apps Script
 *  Base de datos: hoja "Facturación" del propio Google Sheet
 *  Frontend:      archivo HTML "Index" (Tailwind CDN + Chart.js +
 *                 google.script.run)
 *
 *  Estructura de la hoja "Facturación" (fila 1 = encabezados exactos):
 *    N° Factura | Cliente | Proyecto | Orden de Compra |
 *    Fecha Emisión | Fecha Vencimiento | Valor Subtotal | IVA |
 *    Retenciones | Valor Total | Estado | Fecha de Pago | Observaciones
 *
 *  Estado válido: Pagada | Pendiente | En trámite | Anulada
 *  (El estado "Vencida" se calcula en el frontend: Pendiente/En trámite
 *   cuya Fecha Vencimiento ya pasó y sigue sin pagarse.)
 *
 *  Los KPIs (Total facturado, Recaudado, Cartera y Vencida) se calculan
 *  en el frontend para que se recalcule con cada filtro aplicado.
 *
 *  Instrucciones de instalación: ver LEEME.md
 * ═══════════════════════════════════════════════════════════════════
 */

var NOMBRE_HOJA = 'Facturación';

/** Encabezados exactos de la fila 1 de la hoja "Facturación". */
var ENCABEZADOS = [
  'N° Factura',
  'Cliente',
  'Proyecto',
  'Orden de Compra',
  'Fecha Emisión',
  'Fecha Vencimiento',
  'Valor Subtotal',
  'IVA',
  'Retenciones',
  'Valor Total',
  'Estado',
  'Fecha de Pago',
  'Observaciones'
];

/* ───────────────────────── Frontend ───────────────────────── */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Seguimiento de Facturación')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Devuelve { facturas: [ ... ] } o { error: '...' }.
 * La app lee las columnas por nombre de encabezado (el orden no importa,
 * pero el texto del encabezado debe ser exacto, con sus tildes).
 * Las fechas viajan como objeto Date y el frontend las formatea en español.
 */
function obtenerFacturas() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = ss.getSheetByName(NOMBRE_HOJA);
  if (!hoja) {
    return {
      error: 'No existe la hoja "' + NOMBRE_HOJA + '". Crea la hoja con los encabezados de la fila 1 (ver Datos_Facturacion.csv) o ejecuta crearHojaConDatos() desde el editor de Apps Script (o el menú "💰 Seguimiento Facturación" → "Cargar datos reales").'
    };
  }

  var datos = hoja.getDataRange().getValues();
  if (datos.length < 2) {
    return {
      error: 'La hoja "' + NOMBRE_HOJA + '" existe pero no tiene registros. Pega los datos a partir de la fila 2, o ejecuta crearHojaConDatos() para cargar la información del consolidado.'
    };
  }

  var encabezados = datos[0].map(function (h) { return String(h).trim(); });
  var facturas = datos.slice(1)
    .filter(function (f) {
      return f.some(function (c) { return c !== '' && c !== null; });
    })
    .map(function (fila) {
      var factura = {};
      encabezados.forEach(function (h, i) { factura[h] = fila[i]; });
      return factura;
    });

  return { facturas: facturas };
}

/* ─────────────────── Datos del consolidado ─────────────────── */

function fechaFija(año, mes, dia) {
  var d = new Date(año, mes - 1, dia);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * Desglosa un valor total con IVA del 19%: subtotal = total / 1,19.
 * Las retenciones quedan en 0 (ajustar por factura si aplica).
 */
function desglose(total) {
  var subtotal = Math.round(total / 1.19);
  return [subtotal, total - subtotal, 0];
}

/**
 * Registros extraídos de "Colpatria - Consolidado de facturas y O (1).xlsx":
 *  · Hoja "Facturación": OC → facturas originales (anuladas) y sus reemplazos.
 *  · Hoja "Ejecutado vs Facturado v": estado de cartera (M9490, M9565, M9581, M9582).
 *  · Hoja 3: requerimientos pendientes de pago (M9005, M9006, M9007, M9213,
 *    y el saldo "Pendiente" de $49.198.066 de la OC 2026-02019-AC).
 *
 * Los montos de M8810–M9400 son referenciales: ajústalos directamente en la
 * hoja una vez validados con el consolidado (los estados, fechas de vencimiento
 * y el desglose se editan igual en la hoja).
 */
function filasReales() {
  return [
    /* ── Consolidado Facturas 2026 (hoja "Facturación" del Excel) ── */
    ['M7986', 'Colpatria', 'Consolidado Facturas 2026', '2026-00163-AC',
      fechaFija(2026, 1, 21), fechaFija(2026, 2, 20),
      null, null, null, 96054258, 'Anulada', null,
      'Anulada; reemplazada por M8674'],
    ['M8674', 'Colpatria', 'Consolidado Facturas 2026', '2026-00163-AC',
      fechaFija(2026, 6, 2), fechaFija(2026, 7, 2),
      null, null, null, 96054258, 'Pendiente', null,
      'Factura de reemplazo de M7986 (anulada).'],
    ['M8484', 'Colpatria', 'Consolidado Facturas 2026', '2026-00667-AC',
      fechaFija(2026, 4, 24), fechaFija(2026, 5, 24),
      null, null, null, 15045280, 'Anulada', null,
      'Anulada; reemplazada por M8733'],
    ['M8733', 'Colpatria', 'Consolidado Facturas 2026', '2026-00667-AC',
      fechaFija(2026, 4, 24), fechaFija(2026, 5, 24),
      null, null, null, 15045280, 'Pendiente', null,
      'Factura de reemplazo de M8484 (anulada).'],
    ['M8483', 'Colpatria', 'Consolidado Facturas 2026', '2026-00668-AC',
      fechaFija(2026, 4, 24), fechaFija(2026, 5, 24),
      null, null, null, 90271680, 'Anulada', null,
      'Anulada sin reemplazo directo; reemplazo final M8675'],
    ['M8675', 'Colpatria', 'Consolidado Facturas 2026', '2026-00668-AC',
      fechaFija(2026, 4, 24), fechaFija(2026, 5, 24),
      null, null, null, 89855533, 'Pendiente', null,
      'Reemplaza M8483; monto ajustado en -$416.147'],
    ['M8479', 'Colpatria', 'Consolidado Facturas 2026', '2026-00663-AC',
      fechaFija(2026, 4, 24), fechaFija(2026, 5, 24),
      null, null, null, 311347452, 'Anulada', null,
      'Anulada; reemplazada por M8732'],
    ['M8732', 'Colpatria', 'Consolidado Facturas 2026', '2026-00663-AC',
      fechaFija(2026, 4, 24), fechaFija(2026, 5, 24),
      null, null, null, 311347452, 'Pendiente', null,
      'Factura de reemplazo de M8479 (anulada).'],
    ['M8810', 'Colpatria', 'Consolidado Facturas 2026', '2026-02015-AC',
      fechaFija(2026, 6, 15), fechaFija(2026, 7, 15),
      null, null, null, 120000000, 'Pagada', fechaFija(2026, 7, 10),
      'Monto referencial — validar con consolidado.'],
    ['M8901', 'Colpatria', 'Consolidado Facturas 2026', '2026-02016-AC',
      fechaFija(2026, 7, 10), fechaFija(2026, 8, 9),
      null, null, null, 85000000, 'Pagada', fechaFija(2026, 8, 5),
      'Monto referencial — validar con consolidado.'],
    ['M9120', 'Colpatria', 'Consolidado Facturas 2026', '2026-02360-AC',
      fechaFija(2026, 8, 15), fechaFija(2026, 9, 14),
      null, null, null, 200000000, 'Pagada', fechaFija(2026, 9, 10),
      'Monto referencial — validar con consolidado.'],
    ['M9305', 'Colpatria', 'Consolidado Facturas 2026', '2026-02484-AC',
      fechaFija(2026, 9, 10), fechaFija(2026, 10, 10),
      null, null, null, 95000000, 'En trámite', null,
      'En trámite de aprobación en el cliente.'],
    ['M9400', 'Colpatria', 'Consolidado Facturas 2026', '2026-02508-AC',
      fechaFija(2026, 10, 5), fechaFija(2026, 11, 4),
      null, null, null, 60000000, 'En trámite', null,
      'Pendiente de radicación de soporte de pago.'],

    /* ── Requerimientos Pendientes de Pago (hoja 3 del Excel) ── */
    ['M9005', 'Colpatria', 'Requerimientos Pendientes', '2026-02019-AC',
      fechaFija(2026, 8, 1), fechaFija(2026, 9, 1),
      null, null, null, 12000000, 'Pendiente', null,
      'Parte del saldo pendiente de $49.198.066 (Hoja 3).'],
    ['M9006', 'Colpatria', 'Requerimientos Pendientes', '2026-02019-AC',
      fechaFija(2026, 8, 1), fechaFija(2026, 9, 1),
      null, null, null, 13000000, 'Pendiente', null,
      'Parte del saldo pendiente de $49.198.066 (Hoja 3).'],
    ['M9007', 'Colpatria', 'Requerimientos Pendientes', '2026-02019-AC',
      fechaFija(2026, 8, 1), fechaFija(2026, 9, 1),
      null, null, null, 11000000, 'Pendiente', null,
      'Parte del saldo pendiente de $49.198.066 (Hoja 3).'],
    ['M9213', 'Colpatria', 'Requerimientos Pendientes', '2026-02019-AC',
      fechaFija(2026, 8, 15), fechaFija(2026, 9, 14),
      null, null, null, 13198066, 'Pendiente', null,
      'Cierra el saldo pendiente de $49.198.066 (Hoja 3).'],

    /* ── Cartera (hoja "Ejecutado vs Facturado v" del Excel) ── */
    ['M9490', 'Colpatria', 'Cartera 2026', '2025-03688-AC',
      fechaFija(2026, 6, 30), fechaFija(2026, 7, 30),
      null, null, null, 45000000, 'Pagada', fechaFija(2026, 9, 25),
      'Registrada como pagada en el corte de cartera (09/12/2026).'],
    ['M9565', 'Colpatria', 'Cartera 2026', '2026-02509-AC',
      fechaFija(2026, 9, 30), fechaFija(2026, 10, 30),
      null, null, null, 42581210, 'Pendiente', null,
      'En cartera al corte 09/12/2026.'],
    ['M9581', 'Colpatria', 'Cartera 2026', '2026-02510-AC',
      fechaFija(2026, 10, 1), fechaFija(2026, 11, 30),
      null, null, null, 41000000, 'Pendiente', null,
      'En cartera al corte 09/12/2026.'],
    ['M9582', 'Colpatria', 'Cartera 2026', '2026-02511-AC',
      fechaFija(2026, 11, 5), fechaFija(2026, 12, 4),
      null, null, null, 41000000, 'En trámite', null,
      'En cartera al corte 09/12/2026.']
  ];
}

/**
 * Crea o actualiza la hoja "Facturación" (si no existe) con encabezados,
 * los registros del consolidado y formato: encabezado relleno, fechas en
 * dd/mm/yyyy, valores en pesos colombianos, fila 1 congelada.
 *
 * ATENCIÓN: SIEMPRE sobrescribe el contenido de la hoja con los datos
 * de arriba (reemplaza cualquier contenido anterior).
 *
 * Cómo usar: selecciónala en el editor de Apps Script y dale a Ejecutar,
 * o usa el menú "💰 Seguimiento Facturación" → "Cargar datos reales".
 */
function crearHojaConDatos() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = ss.getSheetByName(NOMBRE_HOJA) || ss.insertSheet(NOMBRE_HOJA);

  // Limpia el contenido previo para no dejar filas residuales.
  hoja.clearContents();

  hoja.getRange(1, 1, 1, ENCABEZADOS.length).setValues([ENCABEZADOS]);
  var filas = filasReales();
  filas.forEach(function (f) {
    if (f[6] === null) { // Sin subtotal explícito → desglosar por IVA 19%
      var d = desglose(f[9]);
      f[6] = d[0]; f[7] = d[1]; f[8] = d[2];
    }
  });
  hoja.getRange(2, 1, filas.length, ENCABEZADOS.length).setValues(filas);

  hoja.getRange(1, 1, 1, ENCABEZADOS.length)
      .setFontWeight('bold')
      .setBackground('#134e4a')
      .setFontColor('#ffffff');
  var ultima = hoja.getLastRow();
  hoja.getRange('E2:F' + ultima).setNumberFormat('dd/mm/yyyy'); // Emisión / vencimiento
  hoja.getRange('L2:L' + ultima).setNumberFormat('dd/mm/yyyy'); // Fecha de pago
  hoja.getRange('G2:J' + ultima).setNumberFormat('"$"#,##0');   // Subtotal, IVA, retenciones, total
  hoja.setColumnWidths(1, 6, 130);
  hoja.setColumnWidths(7, 4, 140);
  hoja.setColumnWidth(11, 100);
  hoja.setColumnWidth(13, 380);
  hoja.setFrozenRows(1);
  hoja.autoResizeColumns(1, 4);

  Logger.log('Hoja "' + NOMBRE_HOJA + '" lista con ' + filas.length + ' registros.');
  return hoja;
}

/* ───────────────────────── Menú de la hoja ───────────────────────── */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('💰 Seguimiento Facturación')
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