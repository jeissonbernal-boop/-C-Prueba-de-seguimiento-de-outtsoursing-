# 💰 Web App de Seguimiento de Facturación

Aplicación web en Google Apps Script para el seguimiento de facturación,
recaudo y cartera, manteniendo la misma línea gráfica de la web app de
Seguimiento de Personal (identidad Ceiba, tarjetas blancas redondeadas,
desplegables animados).

## Archivos

| Archivo | Rol |
|---|---|
| `Code.gs` | Backend: lee la hoja "Facturación", expone `obtenerFacturas()` y crea/actualiza la hoja con los 21 registros del consolidado (`crearHojaConDatos()`). |
| `Index.html` | Frontend: KPIs, filtros, tablero (barras Facturado vs Recaudado y ranking de saldo pendiente por cliente), tabla con detalle desplegable y vista agrupada. |
| `Datos_Facturacion.csv` | Estructura y datos semilla de la hoja (para pegar manualmente). |
| `LEEME.md` | Este archivo. |

## Estructura de la hoja "Facturación" (fila 1 = encabezados exactos)

`N° Factura | Cliente | Proyecto | Orden de Compra | Fecha Emisión |
Fecha Vencimiento | Valor Subtotal | IVA | Retenciones | Valor Total |
Estado | Fecha de Pago | Observaciones`

- **Estado** admite: `Pagada`, `Pendiente`, `En trámite`, `Anulada`.
  El estado **"Vencida"** se deriva automáticamente en el frontend (facturas
  Pendiente/En trámite cuya fecha de vencimiento ya pasó).
- Los valores viajan como **números** (no texto con `$`), para que la suma
  funcione. En el Excel original los montos venían como texto; ya fueron
  convertidos.

## Instalación (mismos pasos que la web app de Personal)

1. Abre el Google Sheet donde quieres la base de datos.
2. **Extensiones → Apps Script**, pega el contenido de `Code.gs`.
3. Crea un archivo HTML llamado `Index` (ícono **+ → HTML**) y pega el
   contenido de `Index.html`.
4. Ejecuta la función `crearHojaConDatos` una sola vez (aparecerá el menú
   **💰 Seguimiento Facturación → Cargar datos reales**).
5. **Implementar → Nueva implementación → App web**
   (Ejecutar como: yo · Quién tiene acceso: según tu política).

> ⚠️ Tras editar `Code.gs` o `Index.html`: **Implementar → Gestionar
> implementaciones → ✏️ → Nueva versión** para que los cambios se reflejen
> en la misma URL.

## Fuente de datos

Extraído de `Seguimiento de facturas/Colpatria - Consolidado de facturas y O (1).xlsx`
(21 registros):

- **Hoja "Facturación"** (Consolidado Facturas 2026): 8 facturas reales con
  OC y reemplazos (M7986→M8674, M8484→M8733, M8483→M8675, M8479→M8732), más
  M8810, M8901, M9120 (pagadas) y M9305, M9400 (en trámite).
- **Hoja 3 (Requerimientos pendientes)**: M9005, M9006, M9007, M9213 y el
  saldo "Pendiente" de $49.198.066 de la OC 2026-02019-AC.
- **Hoja "Ejecutado vs Facturado v" (cartera 09/12/2026)**: M9490 (pagada),
  M9565, M9581, M9582.

> ⚠️ Los montos de M8810–M9400 y el reparto del saldo de la Hoja 3 son
> **referenciales** (el consolidado no los detalla por factura). Ajústalos
> directamente en la hoja; los KPIs, gráficos y grupos se recalculan solos.
> El subtotal/IVA se autodesglosan con IVA del 19 % al cargar.

## Funcionalidades

1. **KPIs dinámicos** (se recalculan con cada filtro): Total Facturado,
   Total Recaudado (con % y barra), Cartera Pendiente y Cartera Vencida
   (alerta roja + cantidad).
2. **Filtros simultáneos**: Cliente, Proyecto, Estado (incluye el derivado
   "Vencida") y Periodo (mes/año de emisión).
3. **Vista agrupada**: alterna entre tabla plana, agrupación por **Cliente**
   o por **Proyecto**, con subtotal facturado y pendiente por grupo.
4. **Detalle desplegable por factura**: desglose subtotal/IVA/retenciones,
   orden de compra, fecha real de recaudo, días de mora y notas de cobro.
5. **Tablero visual**: barras *Facturado vs Recaudado* por mes (Chart.js) y
   ranking de saldo pendiente por cliente.

## Vista previa local

Abre `Index.html` directamente en el navegador: funcionará en "modo vista
previa" con los 21 registros incrustados (mismos datos del consolidado),
sin necesidad de Apps Script.