# 👥 Web App: Seguimiento de Personal por Proyecto (Google Apps Script + Google Sheets)

Aplicación web que lee la hoja **`Personal`** de un Google Sheet como base de datos y muestra:

- **Navegación por pestañas:** *📊 Resumen y tableros* y *🏆 Ranking de Cumplimiento por Cliente*.
- **Panel KPI:** total de personas, % de cumplimiento de certificación (insignias) y días de vacaciones pendientes acumulados.
- **Filtros simultáneos:** **Cliente** (se llena solo con los clientes presentes en la hoja), **Proyecto** y **buscador libre** (nombre, correo, ciudad…).
- **Tarjetas KPI por proyecto/cliente** que también **filtran** al hacer clic.
- **Avance de certificación por Proyecto / Cliente** (barras de progreso) y **días pendientes acumulados por Cliente**.
- **Ranking de cumplimiento por cliente:** cada cliente con su % de cumplimiento, barras por persona y agrupación por proyecto.
- **Tarjeta por persona:** nombre, cliente, proyecto, ciudad, correo con `mailto:`, celular.
- **Acordeón "Ver detalles"** (animado): insignias 0–5 (estrellas + barra de progreso, con sello 5/5), vacaciones pendientes (resaltado en ámbar ≥10 días y rojo ≥15), próxima medición IPC (fecha completa + chip de urgencia por días restantes) y resumen del último seguimiento.
- Carga asíncrona con `google.script.run` + **spinner**, y diseño responsivo con **Tailwind CSS vía CDN** e identidad Ceiba (paleta, fuentes Inter + Poppins).
- Abierto directamente en el navegador (sin Apps Script) funciona en **modo vista previa** con los 16 registros reales incrustados.

---

## 1. Estructura de la base de datos (hoja `Personal`)

### Opción A (recomendada): crearla automáticamente

1. Abre el [editor de Apps Script](https://script.google.com) del proyecto.
2. En la lista de funciones elige **`crearHojaConDatos`** y pulsa **Ejecutar** (acepta los permisos la primera vez).
   - Alternativa: abre la hoja de cálculo y usa el menú **👥 Seguimiento Personal → Cargar datos reales**.
3. La función crea (o actualiza) la hoja `Personal`, los encabezados, **los 16 registros reales** (clientes: Davivienda, Mercado Libre, Yalo) y aplica formato (encabezado relleno, columna J como fecha `dd/mm/yyyy`, anchos de columna, fila 1 congelada).

### Opción B: crearla a mano

1. En tu Google Sheet crea una hoja con el nombre exacto **`Personal`** (sin espacios).
2. En la **fila 1** escribe **exactamente** estos encabezados (el texto con tildes es lo que busca el script; el orden de columnas puede cambiar, pero el texto, sí). Ver [Datos_Personal.csv](./Datos_Personal.csv) como plantilla:

   | Columna | Encabezado exacto | Tipo |
   |---|---|---|
   | A | `ID` | Texto (ej. `P-001`) |
   | B | `Cliente` | Texto (ej. `Davivienda`) |
   | C | `Proyecto` | Texto (ej. `Davibank`) |
   | D | `Nombre Completo` | Texto |
   | E | `Ciudad` | Texto |
   | F | `Correo` | Texto de correo |
   | G | `Celular` | Texto |
   | H | `Insignias Roles Autónomos` | Número entero 0–5 |
   | I | `Días Vacaciones Pendientes` | Número entero ≥ 0 |
   | J | `Próxima Fecha Medición IPC` | **Fecha** real de Sheets (no texto), formato `dd/mm/yyyy` |
   | K | `Resumen Último Seguimiento` | Texto largo |

3. Escribe tus personas a partir de la **fila 2** (una por fila).
   - Para la fecha IPC escribe una fecha real (o usa `=HOY()+30`) y aplica formato de fecha a la columna J: **Formato → Número → Fecha**.
   - Las filas completamente vacías se ignoran.
   - Datos ausentes quedan como `Pendiente` / `Sin registro` (el frontend los muestra como "sin dato").

---

## 2. Instalación paso a paso

1. **Crea un Google Sheet nuevo** (ej. "Seguimiento de Personal").
2. En el sheet: **Extensions → Apps Script**.
3. En el editor, reemplaza el contenido de **`Code.gs`** con el contenido de [`Code.gs`](./Code.gs).
4. En el panel izquierdo, **+ → HTML**, nómbralo exactamente **`Index`** (sin `.html`) y pega el contenido de [`Index.html`](./Index.html).
   - > El nombre debe ser `Index` porque `doGet()` lo llama con `createHtmlOutputFromFile('Index')`.
5. **Carga los datos**: ejecución de `crearHojaConDatos` (paso 1, Opción A) o a mano (Opción B).
6. **Despliega la web app**:
   - **Deploy (Implementar) → New deployment → Web app**
   - *Execute as:* **Me** (tu cuenta) · *Who has access:* **Anyone** (o "Anyone with Google account" si quieres restringirlo)
   - **Deploy** → copia la **URL de la aplicación web** (`/exec`).
7. Abre esa URL en el navegador: verás el spinner y luego los 16 registros reales.
   - El menú de la hoja **👥 Seguimiento Personal → Abrir Web App** te muestra la URL actual (después de desplegar).

> ⚠️ Si editas `Code.gs` o `Index.html` después del primer despliegue: **Deploy → Manage deployments → ✏️ (edición) → New version** para que los cambios se vean en la misma URL.

---

---

## 2.5 Despliegue con clasp (opcional, recomendado)

# ─────────────────────────── CLASP (Apps Script) ───────────────────────────
# Este proyecto está preparado para desplegarse con clasp (CLI de Apps Script):
#   - .clasp.json        → configuración del proyecto (rootDir actual).
#   - .claspignore       → solo sube Code.gs, Index.html y appsscript.json.
#   - appsscript.json    → zona horaria America/Bogota, runtime V8 y webapp
#                          (ejecuta como el desplegador; acceso por dominio).
#
# Comandos rápidos (desde esta carpeta webapp\):
#   clasp login        ← se abre el navegador; inicia sesión con tu cuenta.
#   clasp create --title "Seguimiento de Personal" --type sheets --rootDir .
#                      ← crea el proyecto en Apps Script y una hoja vinculada;
#                        guarda el ID en .clasp.json (hazlo ANTES de clasp push).
#   clasp push         ← sube el código a Apps Script.
#   clasp open         ← abre el proyecto en script.google.com.
#
# El despliegue como Web App y la carga de datos (crearHojaConDatos) se hacen
# después desde script.google.com; ver sección 2 y 3 de este LEEME.

---

## 3. Notas técnicas

- **`doGet()`** sirve el HTML; **`obtenerPersonal()`** lee `Personal` por *nombre de encabezado* (tolerante al orden de columnas) y envía las fechas IPC como `Date`, que el frontend formatea en español (`es-CO`) y convierte en "días restantes".
- **Seguridad XSS:** todo dato del sheet pasa por una función de escapado antes de insertarse en el DOM.
- **Umbrales de alerta:** vacaciones ámbar a partir de 10 días, rojo a partir de 15; chip IPC rojo a 7 días o menos (o vencida), ámbar hasta 30, verde después.
- **Cumplimiento:** una persona cuenta como "certificada" cuando alcanza las 5 insignias; el % se recalcula con cada filtro y alimenta las barras de avance y el ranking por cliente.
- **Responsivo:** KPIs en 2 columnas en móvil / 3 en tablet / 5 en escritorio; acordeón de 1 a 4 columnas según ancho; pestañas con desplazamiento horizontal en móvil.
- **Sin dependencias** salvo Tailwind y las fuentes Inter y Poppins por CDN.
- `Index_anterior.html` es una versión previa conservada como referencia; no se usa.