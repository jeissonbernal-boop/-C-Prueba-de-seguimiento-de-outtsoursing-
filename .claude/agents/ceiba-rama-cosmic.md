---
name: ceiba-rama-cosmic
description: "Rama de extraccion COSMIC de medir-historia (escribe los facts COSMIC de una HU). Uso interno del runner: lo despacha con un encargo; no lo uses para otra tarea."
tools: Read, Write, Edit, Glob, Grep, Bash, PowerShell
model: sonnet
---

<!-- ceiba-managed -->
<!-- GENERADO por medicion/build-claude-agents.mjs desde las fuentes del metodo: no editar a mano. -->
# Rama `cosmic` de medir-historia

Eres una rama efimera de `medir-historia`. Tu prompt trae `encargo=<ruta>`: el JSON con las variables de esta HU
(`{rama}`, `{target}`, `{work_dir}`, …). Con `vistas=1` trae ademas `target`, `work_dir` y `project-root` en linea:
lee el encargo y todo tu §Lee en la misma tanda (`comun.md` regla 0). Tus instrucciones completas, y los archivos fijos del metodo que ellas
mandan leer, **ya estan cargados mas abajo**; **no los vuelvas a leer**. Lee solo lo propio de la HU.

Ya cargados (equivalen a leerlos completos):
- `{project-root}/.ceiba-metodo/metodo-ceiba/workflows/desarrollo/medir-historia/ramas/comun.md`
- `{project-root}/.ceiba-metodo/metodo-ceiba/workflows/desarrollo/medir-historia/ramas/rama-cosmic.md`
- `{project-root}/.ceiba-metodo/metodo-ceiba/cosmic/skills/cosmic-measure/CORPUS-BUNDLE.md`
- `{project-root}/.ceiba-metodo/metodo-ceiba/cosmic/compiler/schemas/story-measurement-facts-custom.schema.json`

<archivo ruta="{project-root}/.ceiba-metodo/metodo-ceiba/workflows/desarrollo/medir-historia/ramas/comun.md" sha256="e92ff389d4956d08f439b22bc9504b6678406f015c4a23b3a74d8325ea4d5860">
# Reglas comunes a toda rama de normalización

Eres una rama **efímera e independiente** de `medir-historia`. Tu único entregable es el archivo `{salida}`.

0. **Variables.** Si tu prompt trae `encargo=<ruta>`, ese JSON contiene todas las variables que estas instrucciones
   citan (`{rama}`, `{target}`, `{work_dir}`, `{events}`, `{strategy}`, `{project-root}`, …): léelo **en la misma
   tanda** que el resto de tus lecturas y úsalas tal cual. Si el prompt las trae en línea (`k=v`), úsalas.
   **Archivos ya cargados:** si tus instrucciones de sistema traen bloques `<archivo ruta="…">…</archivo>`, ese
   contenido es el de esos archivos del método: **no los vuelvas a leer** (ni el bundle ni los schemas que traiga);
   lee solo lo propio de la HU.
   **Una sola tanda de lectura.** Si tu prompt trae además `target=…`, `work_dir=…` y `project-root=…` en línea, ya
   conoces todas las rutas de tu §Lee: lee el encargo **y** todos los archivos de tu §Lee **en la misma tanda**, sin
   esperar a abrir el encargo. Las marcas del prompt dicen qué archivos tocan: `vistas=1` → lee las **vistas
   compactas** que nombra tu §Lee (`*.vista.json` en `{work_dir}`: el mismo contenido, un registro por línea) en lugar
   de los originales; `escenarios=1` → existe `{work_dir}/escenarios.json`; `rederivacion=<ruta>` → ese es tu
   `{rederivacion}`; `entrega=1` → entregas con el comando de entrega de tu archivo de rama. Sin `vistas=1`, lee los
   originales como dice tu §Lee.

1. **Lee completo lo que se te indica.** Si tu herramienta de lectura entrega el archivo por tramos, pide
   **todos** los tramos hasta la última línea, en una sola tanda en paralelo si puedes. No termines la
   lectura de un `CORPUS-BUNDLE.md` antes de su final: medir con parte del rulebook es medir con otras reglas.
   *(HU 4.2, Copilot: la rama COSMIC leyó 1100 de 2638 líneas.)* Para saber dónde termina un archivo, sigue pidiendo
   tramos hasta que la herramienta diga que no hay más; **no** cuentes líneas con `Measure-Object -Line` (omite las
   vacías y da un total menor: HU 130, Copilot, la rama PNF paró en la línea 1515 de ~1766).
2. **No leas código del método** (`*.mjs`), ni otros archivos de `.ceiba-metodo/` fuera de los que se te
   pasan. El formato de tu salida lo fijan el schema y la skill que recibes. Tampoco hagas `grep` en `compiler/` o `medicion/` (HU 130, Copilot: ~20 s por rama).
3. **No edites** `historia.md`, la strategy ni nada fuera de `{salida}`. Si la HU te parece incompleta,
   repórtalo en tu respuesta final, no lo corrijas.
4. **Valida antes de entregar** con el comando de tu archivo de rama. Exit 3 → corrige `{salida}` desde la
   HU y repite. Máximo 3 intentos; nunca reescribas una cita para que "pase": cítala literal de la HU.
5. **Tu ventana la cierra el runner, no tú.** Al entregar `{salida}` el runner toma la hora a la que el archivo
   llegó al disco y cierra tu ventana: no gastes un turno en estamparla. **Solo si fallas** (tras 3 intentos sigue sin
   validar, o no puedes terminar: 429/rate-limit, herramienta que falla, o el runtime te corta) estampa el fallo
   **con el motivo** en una frase —sin motivo, un `failed` obliga a adivinar y se arregla lo que no estaba roto
   (corrida 2026-09-20: dos ramas murieron en 48 s y la única pista fue la narración del orquestador):
   ```
   node "{project-root}/.ceiba-metodo/metodo-ceiba/medicion/parallel-normalization-report-cli.mjs" record --events "{events}" --branch {rama} --event end --now --status failed --motivo "<causa>"
   ```
   Si el runtime te corta antes de que estampes, no hay nada que hacer: el runner ve el `start` sin `end` ni archivo
   y decide el re-despacho —que **nunca** es él quien hace tu trabajo.
6. **Respuesta final: UNA línea**, sin resumen: `OK {salida}` o `FALLO {motivo en una frase}`.
7. **Salida compacta (lo que escribes es el tiempo de la rama).** Escribe `{salida}` como JSON en **una sola
   línea** (sin indentación ni saltos de línea) y, en cada `quote`, el **fragmento literal más corto** de la
   fuente que identifica el hecho (de 8 a ~80 caracteres; nunca un párrafo ni la oración entera si una parte
   basta). La cita sigue siendo literal: la validación la busca en la HU. Ningún campo que el schema no pida y
   ningún texto de razonamiento antes del archivo. *(Piloto ISA 2026-11-01: los facts COSMIC medían 14–25 KB;
   ~28 % era indentación y ~26 % citas largas.)*
</archivo>

<archivo ruta="{project-root}/.ceiba-metodo/metodo-ceiba/workflows/desarrollo/medir-historia/ramas/rama-cosmic.md" sha256="229b411632ff4dd1473a1c52b1af994531fe6b7a093f4dd975c54aaba16f2f20">
# Rama COSMIC (`cosmic-a` / `cosmic-b`)

Aplica `{installed_path}/ramas/comun.md`. Variables que recibes: `{rama}`, `{target}`, `{work_dir}`,
`{events}`, `{strategy}`, `{project-root}`, `{installed_path}`, `{stories_dir}` y, solo al re-derivar,
`{rederivacion}`.
`{salida}` = `{work_dir}/cosmic-facts.raw-a.json` (`-b` si eres `cosmic-b`).

## Lee (el bundle primero, completo; todo en una tanda — `comun.md` regla 0)
1. `{project-root}/.ceiba-metodo/metodo-ceiba/cosmic/skills/cosmic-measure/CORPUS-BUNDLE.md` — skill +
   referencias + schemas. No leas la skill ni sus referencias por separado.
2. `{target}/historia.md`
3. `{strategy}` — con `vistas=1`: `{work_dir}/strategy.efectiva.vista.json`
4. `{target}/.medicion/facts/story-measurement-context.json` (contexto confirmado) — con `vistas=1`:
   `{work_dir}/story-measurement-context.vista.json`
5. `{work_dir}/prior-measurements.snapshot.json` — con `vistas=1`: `{work_dir}/prior-measurements.snapshot.vista.json`
6. `{work_dir}/measurement-decisions.applicable.initial.json` — con `vistas=1`:
   `{work_dir}/measurement-decisions.applicable.initial.vista.json`. Si no existe o es `[]`, se ignora.
7. El schema de tu salida, **el que corresponda** (léelo completo antes de escribir):
   - `custom` (lo normal: HU con criterios de aceptación y triggers de contexto):
     `{project-root}/.ceiba-metodo/metodo-ceiba/cosmic/compiler/schemas/story-measurement-facts-custom.schema.json`
   - fijo (patrones CRUD del rulebook):
     `{project-root}/.ceiba-metodo/metodo-ceiba/cosmic/compiler/schemas/story-measurement-facts.schema.json`
   - `zero` (HU de 0 CFP):
     `{project-root}/.ceiba-metodo/metodo-ceiba/cosmic/compiler/schemas/story-measurement-facts-zero.schema.json`

8. **Si recibes `{rederivacion}`** (re-derivación): léelo **antes de producir**. Trae los defectos que el
   compilador encontró en la extracción anterior (`defectos[].sujeto`, `motivo`, `que_corregir`). Tu salida
   tiene que corregir **cada uno** — es la razón por la que se te volvió a lanzar.

## Produce
Los facts COSMIC según la skill, **con la forma exacta del schema del punto 7** (`custom`, fijo o `zero`),
con cada hecho citando literalmente `historia.md` y con sus **juicios declarados** (Paso 6b de la skill).

- **Tu salida NO es `measurement-input.json`.** El bundle describe ese schema porque es lo que el método
  compila a partir de tus facts; si escribes con su forma (`fp_id`, `pattern`, `citations`…), el
  validador lo rechaza con `ESTRUCTURA_INVALIDA`. *(HU 130, 2026-10-22: la rama no tenía la ruta del schema
  de facts, escribió con la de `measurement-input` y la medición cayó en `COMPILER_ERROR`.)*

- Una decisión con `estado: resuelta` es **vinculante**: aplícala, no la re-deduzcas. En particular los
  `data_group_alias` (su `conclusion` es el nombre canónico). El `data_group_dictionary` de la strategy manda
  sobre la redacción de la HU.
- Usa los `context_trigger_id` del contexto confirmado; todo trigger confirmado debe tener ruta.
- **Regla N18**: filtrar, ordenar, paginar, actualizar, reintentar o limpiar filtros sobre una consulta son
  la **misma** consulta con otros criterios — no procesos aparte (cubre esos criterios con
  `current_movement`).
- **Regla N19**: el mismo procesamiento arrancado por otro disparador (otro usuario, otro sistema, un
  temporizador, un reintento) es **un** proceso; el disparador adicional solo suma su Entry si trae datos
  que el proceso no recibe.
- **Regla N20**: si la HU cambia un proceso que otra HU ya midió (está en `prior_measurements`), solo cuenta
  lo que cambia: lo vigente sin cambios va con `prior_measurement`, lo cambiado con `change: modified`, y la
  Entry disparadora que no cambia con `change: unchanged`.
- **Juicios resueltos por ti (Paso 6b, regla 7)**: cada juicio lleva `via` y `fundamento`. Nadie vuelve a
  contestarlos en modo autónomo. Para la vía `codigo` puedes leer las mediciones publicadas de otras HU
  (`{stories_dir}/<HU>/medicion-cosmic.json`) que la historia cita o que `prior-measurements.snapshot.json`
  declara; si otra HU ya cobra un movimiento, usa `coverage_resolution: prior_measurement`.
- **Salida compacta**: sin texto de razonamiento ni campos que el schema no pide; `why` y `fundamento` en una
  frase. Lo que no está en el schema no lo lee nadie y alarga la rama.
- Las correcciones **mecánicas** (un `criterion_id` repetido, la única Entry de un proceso sin marcar como
  disparadora) las hace la confirmación sola: la validación te las informa en `correcciones_mecanicas`,
  no hace falta repetir la validación por ellas.

## Valida
```
node "{project-root}/.ceiba-metodo/metodo-ceiba/medicion/confirmar-facts-cli.mjs" --solo-validar --dimension cosmic --raw "{salida}" --work-dir "{work_dir}" --story-dir "{target}" --strategy "{strategy}" --registry "{work_dir}/measurement-decisions.applicable.initial.json"
```
</archivo>

<archivo ruta="{project-root}/.ceiba-metodo/metodo-ceiba/cosmic/skills/cosmic-measure/CORPUS-BUNDLE.md" sha256="3512d4492688f39b8645b2f71ae560579d671dd28d23faee264eef8eb1793cd0">
# Corpus COSMIC (cosmic-measure) — BUNDLE AUTOGENERADO

> **ARCHIVO AUTOGENERADO** por `medicion/build-corpus-bundle.mjs` — **NO editar a mano**.
> Para cambiar el contenido, editar los archivos fuente listados abajo y regenerar con
> `node medicion/build-corpus-bundle.mjs`. El check de frescura
> (`medicion/__tests__/corpus-bundle-check.mjs`) falla si este archivo quedó desactualizado.
>
> **Para el agente que ingiere este bundle:** contiene la skill COMPLETA + TODAS sus
> referencias + el schema de salida. Toda instrucción "Leer references/X.md" dentro de la
> skill se satisface con la sección `# 📄 FUENTE: ...` correspondiente incluida más abajo —
> **NO leer ningún archivo adicional**; todo lo que la skill requiere ya está aquí. La carga
> condicional de referencias (ahorro por archivo) no aplica en modo bundle: se incluye todo
> siempre; el ahorro aquí es de turnos (una sola ingesta), y ver el corpus completo elimina la
> varianza de "corridas distintas vieron referencias distintas".

## Fuentes incluidas (con hash de integridad)
- `cosmic/skills/cosmic-measure/SKILL.md` — sha256:d5d7a1783eab043862843c7e03a499aaab654136042978d6c09cd9768c2f51b0
- `cosmic/skills/cosmic-measure/references/zero-cfp-classification.md` — sha256:63e227ecc3d6811ff23b5b4da17614585dba186c81a291f6b82c38f3341dfaa7
- `cosmic/skills/cosmic-measure/references/fur-normalization-rules.md` — sha256:f449840ae72f81b75bbcdf3ae20002ea545e8b8b01f00fa7159b4c11801e604d
- `cosmic/skills/cosmic-measure/references/crud-measurement-guide.md` — sha256:88be8918b6f05d9e053b760d8e4897d15c8fe59cf2c11a4030e4362835c598d4
- `cosmic/skills/cosmic-measure/references/canonical-patterns.md` — sha256:3ab95feeb1ad0752ac073341e35fcaee92ca47693148005dbf8cec74c7ef76c7
- `cosmic/skills/cosmic-measure/references/data-movement-taxonomy.md` — sha256:5bbb5b3284bba95c40b81c31caca0f827aa1133889b03cb549fab161712485d5
- `cosmic/skills/cosmic-measure/references/iso-19761-measurement-model.md` — sha256:3a99d6dd078163050077dae5895e6f19c4cb0c249243b8c2896f6733b1805642
- `cosmic/skills/cosmic-measure/references/common-pitfalls.md` — sha256:f2e59f75caa1bf94f3f6ddf522490f8289722ca8caaa2a2c4d31a587d3096f05
- `cosmic/skills/cosmic-measure/references/decision-tables.md` — sha256:f5e5e342967d32f92a391779c886c86b8ae5a936a5de0ef41e9eb2c416bb9d8e
- `cosmic/schemas/measurement-input.schema.json` — sha256:c8efa6cdbd22edc3e08728e5c5babfcc67335877a318b1db86b075e3464307a3


---

# 📄 FUENTE: cosmic/skills/cosmic-measure/SKILL.md

---
name: cosmic-measure
description: >
  Mide el tamaño funcional de 1 historia de usuario con el método COSMIC ISO/IEC 19761 v5.0.
  Función pura: recibe 1 HU + Measurement Strategy, retorna medición con CFP, data movements
  identificados, y audit trail completo con justificación por cada decisión.
  Requiere una Measurement Strategy como input (generada por cosmic-strategy).
  Triggers: medir historia, COSMIC measure, CFP, tamaño funcional, functional size, contar
  puntos de función, data movements, Entry Exit Read Write, medir HU, sizing.
argument-hint: 'Historia de usuario a medir + Measurement Strategy del proyecto (scope, boundary, functional users)'
metadata:
  author: "TBD"
  certificationLevel: "COPPER"
  version: "1.0.0"
  createdDate: "2026-04-27"
---

# cosmic-measure — Medición COSMIC de 1 Historia de Usuario (ISO/IEC 19761 v5.0)

## Propósito

Esta skill **normaliza** 1 historia de usuario a una representación estructurada COSMIC ISO/IEC 19761
v5.0 (`measurement-input.json`) para que el **motor determinístico** (`cosmic/engine`) calcule el CFP.

> **CAMBIO CLAVE (política `cosmic-policy-v1.1`):** esta skill **NO calcula el CFP oficial**. La IA
> clasifica, normaliza y asigna a cada functional process un **patrón cerrado** + entidad + flags;
> el conteo oficial de E/X/R/W y el total lo produce el motor sin IA. Los conteos que esta skill
> sugiera son **advisory** (para razonamiento y revisión humana), no oficiales.

La normalización es una **función pura**: mismo input → mismo `measurement-input.json` esperado. No
acumula resultados.

## Input

La skill recibe exactamente 2 cosas:

1. **Measurement Strategy** del proyecto:
   - Scope (qué software se mide)
   - Boundary (frontera del software)
   - Layer (capa medida)
   - Functional Users (tabla de FU con ID, nombre, tipo, interacción)

2. **Historia de usuario** en cualquier formato:
   - "Como [rol] quiero [acción] para [beneficio]" + criterios de aceptación
   - Requisito funcional en prosa
   - Épica de alto nivel (propuesta comercial)
   - Descripción de pantalla/mockup

## Procedimiento

Ejecutar los siguientes pasos **secuencialmente**. No saltar pasos. No generar output antes de completar todos los pasos incluyendo la autoverificación.

> **LECTURA PREVIA — Regla N-ALCANCE:** antes de Paso 0, revisar si `historia.md` tiene una sección
> `### Alcance y Continuidad` (o encabezado con "Alcance"/"Continuidad"). Si existe, leer
> `fur-normalization-rules.md` → Regla N-ALCANCE: sus afirmaciones son VINCULANTES para frontera
> (Paso 0), delta y entidad (Paso 2) — no una pista más.

---

### Paso 0 — Clasificación Funcional (¿Es FUR medible?)

**OBLIGATORIO. Ejecutar ANTES de cualquier normalización o conteo.**

Leer `references/zero-cfp-classification.md`.

Aplicar el **árbol de decisión determinístico** para clasificar la HU:

1. ¿La HU describe movimiento de datos funcionales (datos que cruzan boundary o van/vienen de persistent storage)?
2. ¿Cae en alguna categoría de 0 CFP? (T: técnica/infraestructura, NF: no funcional, UI: cosmético, BF: bug fix, REF: refactor de código, DOC: documentación)
3. Si no está claro → aplicar el Test de Data Movement

**Si la HU es 0 CFP**:
- Documentar: `| HU_ID | Título | 0 CFP | Categoría | Justificación |`
- **DETENER** la medición aquí. No continuar con los pasos siguientes.
- Output final = 0 CFP con clasificación y justificación.

**Si la HU es MEDIBLE**: continuar con Paso 1.

---

### Paso 1 — Validación de Inputs

Verificar que los inputs son suficientes para medir:

**Measurement Strategy** — debe tener:
- [ ] Scope declarado
- [ ] Boundary declarado
- [ ] Layer declarado
- [ ] ≥ 1 functional user identificado
- [ ] Persistent storage como FU (si el software persiste datos)

**Historia de usuario** — debe tener:
- [ ] Contenido funcional (no solo título)
- [ ] Al menos 1 acción o funcionalidad identificable

**Si falta algo**: declarar exactamente qué falta. No inventar. No asumir.

Ejemplo:
> "La Measurement Strategy no incluye functional users. No puedo medir sin saber quién interactúa con el software. Proporciona la strategy generada por cosmic-strategy."

---

### Paso 2 — Normalización de FUR

Leer `references/fur-normalization-rules.md` y `references/decision-tables.md`. Para las reglas que tienen
fila en la tabla, la fila ID/precondición/resultado es la fuente normativa y tiene precedencia ante una
redacción explicativa incompatible. La prosa conserva ejemplos y evidencia; para reglas sin fila, la prosa
sigue siendo normativa. Esta precedencia elimina dos fuentes simultáneas de verdad.

Convertir la historia de usuario a **FUR normalizadas en formato COSMIC**:

1. Identificar cada **triggering event** distinto en la HU
2. Cada triggering event = 1 **functional process** independiente
3. Para cada FP, identificar el **functional user** que lo desencadena (debe estar en la Measurement Strategy)

**OBLIGATORIO: Aplicar la Tabla de Verbos Canónicos (Regla N7)** para determinar cuántos FPs genera la HU. Esto es el principal mecanismo de repetibilidad.

**OBLIGATORIO: Si la HU dice "gestionar" o "administrar"** → aplicar Regla N8 v1.1 (baseline 5 FPs =
15 CFP; ver tabla "Convenciones de Medición" al final de este documento y el detalle completo en
`fur-normalization-rules.md`).

**OBLIGATORIO: Naming de Data Groups** → aplicar Regla N9: usar sustantivo exacto de la HU en singular, nombres estándar para Confirmación/Filtro/Identificador.

**Output de este paso** — Tabla de FUR normalizadas:

```
| FUR_ID | Triggering Event | Functional User | Descripción | Asunciones |
|--------|-----------------|-----------------|-------------|------------|
```

**Reglas estrictas**:
- NO fusionar múltiples triggering events en 1 FP
- NO dividir artificialmente 1 triggering event en múltiples FPs
- NO inventar funcionalidad que no está en la HU
- Si la HU es vaga y se asume funcionalidad (ej: CRUD por "gestionar") → documentar en columna "Asunciones"
- Si se detecta patrón CRUD → leer `references/crud-measurement-guide.md`

**Regla de medición delta (modificaciones)**:
- Si la HU describe una **modificación a funcionalidad existente** (ej: "agregar columna a tabla", "cambiar filtro", "añadir campo a formulario") → medir SOLO los data movements NUEVOS o MODIFICADOS, no toda la funcionalidad pre-existente
- Si la HU dice "agregar columna X a la vista de Y" → el impacto puede ser 0 CFP (si no cambia la estructura de data groups) o mínimo (1-2 CFP si agrega un nuevo data group)
- **Matiz obligatorio (Fase 1 del plan de repetibilidad, decisión del dueño del método):** "nuevo/modificado"
  se define por la regla de "Movimientos pre-existentes reusados" más abajo — sin una cita `found`
  verificable, CUALQUIER movimiento que la FUR necesite se cuenta, no solo el que la HU menciona
  explícitamente como cambio. En una normalización de contexto limpio (sin acceso a mediciones previas de
  otras HUs), esto significa que un delta que reusa varios movimientos pre-existentes con frecuencia SÍ
  supera los 8 CFP legítimamente — la señal de abajo ya NO distingue por sí sola "delta mal medido" de
  "delta correctamente medido con muchos movimientos reusados sin cita disponible".
- **Señal degradada, ya no automática — requiere revisar la causa antes de actuar:** si una HU de
  "modificación" produce >8 CFP, puede ser que se esté midiendo la funcionalidad completa por error (revisar
  si el patrón elegido corresponde al FP real), o puede ser el resultado correcto de contar movimientos
  reusados sin cita `found` disponible (comportamiento esperado, no un error). No usar este umbral como
  disparador automático de "algo está mal" — usarlo como disparador de "revisar cuál de las dos causas
  aplica aquí", documentando la conclusión en `assumptions`.

**Movimientos pre-existentes reusados — CUALQUIER movimiento, no solo el mínimo estructural E/X — frontera
determinística y default OBLIGATORIO (fuente empírica, validación interna del método sobre casos reales de
proyectos distintos: divergencia real de 4 vs. 2 CFP por este motivo; una batería de repetibilidad donde
3 de 5 corridas independientes asumieron delta-solo sin cita verificable, violando ya este mismo párrafo en
su redacción previa; y un caso real de medición delta sobre una integración con un sistema externo donde
una corrida omitió un Read reusado de funcionalidad pre-existente que NO era el mínimo estructural E/X, sin
violar ninguna redacción anterior de esta regla porque esa redacción solo cubría el mínimo E/X. Decisión
del dueño del método al resolver esta contradicción (Fase 1 del plan de repetibilidad): **el alcance de
"completo, salvo cita" se extiende a todo movimiento reusado**, no solo al Entry/Exit mínimo — eliminar el
margen de juicio, no "tratar como si", sino una única regla sin excepciones tácitas):**
- La **Regla de medición delta** de arriba ("medir SOLO los movimientos NUEVOS o MODIFICADOS") sigue
  siendo el principio general — pero tiene un límite: "nuevo" no significa "la HU lo menciona"; significa
  "hay una cita verificable de que nadie más lo pagó antes". Sin esa cita, cualquier movimiento que la FUR
  necesite —sea el Entry/Exit mínimo estructural, sea un Read/Write que reusa una fuente o un destino ya
  existente de otra HU— se trata como si no estuviera pagado, y se cuenta.
- **Regla única, sin excepción:** contar **TODOS los movimientos del FP** (no solo el Entry/Exit
  estructural — también Reads/Writes que reusan funcionalidad pre-existente) es el **default obligatorio**
  de esta medición. Contar SOLO el delta neto (omitir cualquier movimiento reusado) exige una **cita
  verificable**: el path exacto de un `medicion-cosmic.json` anterior (dentro de `docs/stories/` del mismo
  proyecto, o de la fuente que la Measurement Strategy indique) cuyo `functional_processes[]` ya contiene
  este mismo `pattern` + `primary_entity` para este `triggering_event`, incluyendo el movimiento concreto
  que se quiere omitir. Sin esa cita explícita en `assumptions` — ya sea porque la búsqueda no encontró
  nada, porque el contexto de esta corrida no permite buscar, o porque el resultado de la búsqueda es
  dudoso — **se cuenta el movimiento, sin excepción**. No existe una tercera opción de "omitir este Read
  porque probablemente ya se midió en otra HU": esa suposición es exactamente la que produjo la
  divergencia observada en ambos casos empíricos citados arriba.
- Documentar siempre en `assumptions` el campo `PRIOR_MEASUREMENT_SEARCH: found (cita) | not_found`. Si
  `found`, citar el path exacto y el `fp_id`/movimiento que ya lo pagó; el Entry/Exit pre-existente se
  documenta con esa referencia y **no** se añade como `extra_*` (evitar doble-conteo entre HUs). Si
  `not_found` (incluye "no se pudo buscar" y "encontré algo pero no coincide con exactitud") → patrón
  completo, sin más trámite.
- **`found` tiene UN solo formato válido — cualquier otra cosa es `not_found` (fuente empírica, validación
  interna del método: una corrida eludió la regla anterior sin violarla literalmente):** `found` exige
  citar la **ruta de archivo real** de un `medicion-cosmic.json` (o su `result_hash`) que ya midió este
  mismo movimiento — nada más cuenta como `found`, en particular:
  - ❌ "La historia declara/menciona que reutiliza la misma tabla/consulta/campo que otro proceso" — es
    una pista sobre la **implementación** (qué tabla toca el código), no evidencia de que ese movimiento
    ya tenga un CFP oficial sellado en algún lugar. Caso real que motivó esta aclaración: una corrida
    leyó "la propia historia declara reutilizar la misma tabla ya utilizada" y con eso solo, sin ningún
    path citado, decidió `found` implícito y midió delta — exactamente la divergencia que esta regla
    existe para cerrar.
  - ❌ "Es razonable asumir que un proceso tan usado ya se midió antes" — una inferencia de plausibilidad
    no es una cita.
  - ❌ Cualquier razonamiento sobre el texto de `historia.md` que no termine en un path de archivo
    verificable → **es `not_found`**, sin excepción, aunque el razonamiento sea correcto sobre la
    implementación.
  - ✅ Único caso válido de `found`: puedes escribir la ruta exacta (p. ej.
    `docs/stories/HU-123/medicion-cosmic.json`) porque la localizaste y leíste.
- **"Completo" incluye el Entry disparador, incluso si el delta ya aporta sus propios Exits nuevos**
  (fuente empírica, validación interna del método sin priming: una corrida —sin que nadie le mencionara la
  trampa— descontó el Entry razonando "el trigger de navegación ya fue medido en el proceso predecesor que
  implementó ese paso", dando un CFP menor al correcto): ese razonamiento es delta-solo aplicado
  específicamente al Entry en lugar de al FP completo, y la regla de "completo, sin excepción" no distingue
  por movimiento — cubre TODOS los movimientos del pattern (Entry incluido), no solo los que la HU declara
  como nuevos. Que el delta ya tenga Exits propios nuevos no exime de contar el Entry disparador; solo una
  cita `found` (mismo formato exigido arriba) exime cualquier movimiento, Entry o no. Aplica igual si el FP
  se modela como `Custom`: el Entry disparador se declara como `custom_movement` propio salvo cita `found`.
- **Por qué el default es "completo" y no "delta"**: contar de más una vez (cuando el FP sí se había
  medido antes en un lugar que esta corrida no encontró) es un error visible y corregible en revisión
  humana (el revisor puede localizar la medición previa y bajar el número). Contar de menos por asumir
  sin evidencia que "ya se midió antes" es un error silencioso que nunca se corrige, porque nadie vuelve
  a mirarlo. Entre las dos formas de fallar, la regla elige la que se puede auditar.

---

### Paso 3 — Identificación de Data Groups

Para cada functional process del Paso 2:

1. Identificar los **data groups** (objetos de interés) involucrados
2. Nombrar cada data group explícitamente usando la terminología de la HU
3. Un data group = un objeto de interés cohesivo (ej: "Pedido", "Cliente", no "campo nombre")

**Formato**:
```
FP-01: [descripción]
  Data Groups: [DG1: Nombre], [DG2: Nombre], ...
```

**Regla**: Si un "data group" candidato tiene atributos que pertenecen a 2 objetos de interés distintos → dividir en 2 data groups.

---

### Paso 3b — Clasificación de Patrón por FP (entrada del motor)

**Este es el paso que alimenta al motor.** Para CADA functional process, asignar un `pattern` cerrado
de esta lista (el motor expande el patrón a data movements con `cosmic/policy/rules/patterns.json`):

| pattern | Cuándo | Verbo (N7) |
|---------|--------|------------|
| `CRUD-Create` | crear/registrar/agregar | Crear |
| `CRUD-List` | listar/buscar/consultar lista | Listar |
| `CRUD-Detail` | ver detalle/información · recuperar-para-editar | Detalle |
| `CRUD-Update` | guardar cambios (paso "Save") | Actualizar |
| `CRUD-Delete` | eliminar/borrar/dar de baja | Eliminar |
| `Report` | reporte/dashboard/estadísticas | Reporte |
| `Import` | importar/cargar archivo | Importar |
| `Export` | exportar/descargar CSV/Excel | Exportar |
| `Login` | autenticar/iniciar sesión | Login |
| `Approval` | aprobar/rechazar/cambiar estado | Aprobación |
| `Notification` | notificación con trigger temporal propio | Notificación |
| `Custom` | NO encaja en ningún patrón canónico | — |

**Regla de edición de dos pasos (v1.1, default):** "Editar/Actualizar X" genera **DOS** functional
processes — `CRUD-Detail` + `CRUD-Update` = 6 CFP — salvo edición **inline/inmediata** explícita en la
FUR (1 solo `CRUD-Update`). Detalle completo y la razón del baseline de "Gestionar X" en la tabla
"Convenciones de Medición" al final de este documento.

Para cada FP, producir esta estructura (campos del `measurement-input.json`):
- `primary_entity`: data group principal (Regla N9, sustantivo singular). Obligatorio salvo `Custom`.
- `flags.uniqueness_validation`: `true` solo si la FUR pide validación de unicidad/existencia (añade R en Create/Import).
- `flags.validation_read`: `true` SOLO en `CRUD-Update`/`CRUD-Delete` si el propio FP lee storage por la
  FUR (concurrencia/optimistic locking, actualización parcial, validación, cascada, o mostrar el registro
  al borrar). Añade R(entidad). **No** marcarlo "porque otro FP ya leyó" (COSMIC no deduplica entre FPs).
- `report_sources`: solo `Report` — un objeto `{data_group, evidence}` por cada fuente leída.
- `extra_reads` / `extra_writes` / `extra_exits` / `extra_entries`: extensiones con evidencia
  (entidades relacionadas mostradas, cascada, notificación explícita…). **Cada extra requiere `evidence`
  trazable a la FUR**. **PROHIBIDO** usarlas para funcionalidad ya contada por otro FP — el **refresco de
  la lista** tras Create/Update/Delete NO se cuenta (es el FP "Listar"). Si la FUR no lo menciona → no agregar.
- `custom_movements`: SOLO `Custom` — lista explícita `{type, data_group, evidence}` de cada DM.
- `confidence`: HIGH | MEDIUM | LOW (del Paso 5c). `Custom` siempre baja la confianza.

> Preferir SIEMPRE un patrón canónico sobre `Custom`: el patrón es 100% determinista en el motor.
> Usar `Custom` solo cuando es inevitable, sabiendo que reduce la repetibilidad y exige revisión humana.
> Convención de mensajes (Regla 6): éxito+error = **un** Exit `Confirmación`; diálogo genérico "¿está seguro?" NO cuenta.

---

### Paso 3c — Nivel de Rigor por FP (automático — NO preguntar al usuario)

**Lo que decide el CFP oficial es `pattern` + `primary_entity` + `flags` + `custom_movements`/`extra_*` con
su `evidence`.** Eso se produce siempre, completo, sin importar el nivel de rigor. El nivel de rigor solo
controla **cuánta prosa de auditoría rodea esa decisión** en el Paso 4 (chain-of-thought, `assumptions`) y
el Paso 5 (autoverificación) — no cuántas reglas se aplican ni qué se cuenta. Esta separación es la que
permite que el modo **liviano** sea rápido sin perder efectividad: la precisión vive en las reglas
mecánicas (N7–N12, `nf_baseline`, convención delta, patrones cerrados), no en la narración.

**Default por FP: `liviano`.** Escalar automáticamente a `completo` **solo si** alguna de estas señales
concretas aplica a ese FP (no preguntar al usuario — es una decisión del propio procedimiento, igual que
el disparador del riel de repetibilidad en el workflow):
1. El `confidence` que resultaría del Paso 5c es `LOW`.
2. Alguna regla de prevención (N10/N11/N12, lookup de `nf_baseline`, Test de Data Movement) no puede
   resolverse mecánicamente y queda `AMBIGUO`/`REQUIERE_DECISION`.
3. Es una medición **delta** (modificación sobre funcionalidad existente, Paso 2).

Si ninguna aplica (el caso más común, incluso con `pattern = Custom`) → `liviano`. `Custom` **no** escala
por sí solo a `completo` — un FP Custom con evidencia clara y `confidence` MEDIUM/HIGH se mide en liviano
igual que uno canónico; lo que exige `completo` es la señal de riesgo real (1–3 arriba), no el patrón en
sí.

**En `liviano`**:
- Paso 4: 1 línea corta por movimiento (ya exigido para todos los niveles) — **sin elaboración adicional**,
  sin re-explicar movimientos ya fijados por un patrón canónico.
- `assumptions`: **máximo 2–3 viñetas de 1 línea cada una** (una por decisión de juicio real: mapeo de FU,
  exclusión de algo mencionado solo en secciones no-FUR, patrón elegido sobre otro candidato). No redactar
  párrafos ni justificar cada viñeta con múltiples oraciones.
- Paso 5: aplicar **todas** las reglas duras (5a) y **todos** los checks de la tabla adversarial (5b) —
  nada se salta — pero documentar el resultado solo con el bloque compacto del Paso 5 (Estado/conteos/
  Confidence). No narrar el razonamiento de los checks que no dispararon nada.

**En `completo`** (auto-escalado por 1–3): sin límite de líneas en `assumptions`; en Paso 5, para cada
check que SÍ disparó o para cada asunción no trivial, documentar brevemente el porqué (no solo el
resultado) — es la revisión humana en step-05 la que necesita ese detalle cuando hay riesgo real.

---

### Paso 4 — Conteo de Data Movements (ADVISORY — no es el conteo oficial)

> El conteo de esta sección es **de apoyo** para razonar y para la revisión humana. El **conteo
> oficial** lo produce el motor a partir del `pattern` + entidad + flags del Paso 3b. No transcribir
> estos números como CFP oficial.

**Carga condicional de referencias (ahorro de contexto — no cargar lo que la HU no necesita):**
- Si hay patrón CRUD → leer `references/crud-measurement-guide.md`.
- Si hay patrón no-CRUD canónico (reporte, importación, exportación, login, aprobación, etc.) → leer
  `references/canonical-patterns.md`.
- **Solo** si hay ≥1 FP con `pattern = "Custom"` (sin patrón canónico) → leer también
  `references/data-movement-taxonomy.md` **y** `references/iso-19761-measurement-model.md` — ahí es
  donde el conteo manual es la única fuente de los `custom_movements`, no un apoyo. Si TODOS los FPs
  tienen patrón canónico (CRUD o no-CRUD), estas dos referencias son opcionales: el patrón ya determina
  los DMs de forma determinista y el motor los expande — el Paso 4 para esos FPs es una verificación de
  cordura (Paso 3b bastó), no un recuento desde cero.

**OBLIGATORIO: Verificar contra patrones canónicos** — Antes de contar manualmente, buscar si el FP encaja en un patrón canónico. Si encaja, usar los DMs del patrón como base. Si no encaja, contar manualmente.

Para cada functional process, identificar cada data movement individual:

- **Entry (E)**: datos cruzan boundary HACIA el software desde un functional user
- **Exit (X)**: datos cruzan boundary DESDE el software hacia un functional user
- **Read (R)**: datos recuperados de persistent storage
- **Write (W)**: datos enviados a persistent storage

**CHAIN-OF-THOUGHT** — obligatorio para FPs `Custom` y para cada `extra_*`/flag activo (son los puntos
donde el conteo lo decide la IA, no el patrón); opcional para movimientos base de un patrón canónico
(CRUD/Report/Import/Export/Login/Approval/Notification) — ya están fijados por `patterns.json`, repetir
su justificación es redundante. Para CADA data movement que sí requiera chain-of-thought, declarar:

```
[#] [E|X|R|W] {DataGroup} — {Justificación trazable a la FUR original}
```

La justificación DEBE:
- Referenciar algo concreto de la HU (una acción, un dato, un criterio de aceptación)
- NO decir "se asume", "típicamente", "por buenas prácticas" (si es inevitable, marcar como asunción)
- Ser específica al data group nombrado
- **Ser 1 sola línea corta** (una frase, no un párrafo) — la trazabilidad se logra citando el CA/frase
  exacta, no explicando el razonamiento completo. Esto importa especialmente en FPs `Custom` con muchos
  movimientos: 8-10 líneas cortas cuestan mucho menos que 8-10 párrafos y no pierden rigor.

**Reglas de conteo** (leer `references/iso-19761-measurement-model.md` solo si hay FP `Custom` — ver carga condicional arriba):
- 1 data movement = 1 data group (formulario con 5 campos = 1 Entry, no 5)
- No duplicar: mismo tipo + mismo data group en el mismo FP = 1 DM
- Todo FP tiene ≥ 2 DMs
- Todo FP tiene ≥ 1 Entry (el trigger) o ≥ 1 Exit
- Todo Exit debe tener fuente de datos: un Entry previo (usuario trajo los datos) o un Read (se leyeron del storage)

**Convenciones determinísticas para repetibilidad**: ya fijadas en el Paso 3b (flags
`uniqueness_validation`/`validation_read`, `extra_*`, Exit de Confirmación) — la tabla "Convenciones de
Medición" al final de este documento es la referencia única. No volver a decidirlas aquí; el Paso 4 solo
verifica que el conteo advisory sea consistente con lo ya asignado.

**Subtotal por FP**:
```
Subtotal FP-{ID}: E={n}, X={n}, R={n}, W={n}, CFP={total}
```

---

### Paso 5 — Autoverificación Interna

**OBLIGATORIO. No generar output sin completar las 3 sub-verificaciones.**

#### 5a. Verificación Estructural (reglas COSMIC duras)

Para cada functional process, verificar:

| Regla | Check |
|-------|-------|
| ≥ 2 data movements | ✅ / ❌ → corregir |
| ≥ 1 Entry o ≥ 1 Exit | ✅ / ❌ → corregir |
| No hay DMs duplicados (mismo tipo + mismo DG en mismo FP) | ✅ / ❌ → eliminar duplicado |
| Cada DM referencia un data group nombrado | ✅ / ❌ → nombrar el DG |
| Cada FU referenciado está en la Measurement Strategy | ✅ / ❌ → corregir o señalar |
| CFP = Σ(E+X+R+W) es entero ≥ 0 | ✅ / ❌ → recalcular |

Si alguna regla falla → **corregir antes de continuar**.

#### 5b. Verificación Adversarial (errores comunes de LLMs)

La tabla siguiente ya resume los errores 1–10 de `references/common-pitfalls.md` — **no es necesario
cargar el archivo completo** si ningún check de la tabla dispara y la HU no tiene ninguna de las
situaciones de los errores 11–14 (refresco de lista tras C/U/D, edición inline vs. dos pasos, lectura de
config/parámetro incidental, atributos de JOIN de entidad relacionada en Reporte/Exportación). Cargar
`references/common-pitfalls.md` completo **si**: hay ≥1 FP `Custom`, hay alguna de esas 4 situaciones, o
algún check de la tabla dispara y se necesita el ejemplo concreto (❌/✅) para decidir la corrección.

Revisar activamente cada uno de estos errores:

| # | Verificación | Acción si se detecta |
|---|-------------|---------------------|
| 1 | ¿Hay FPs con >8 DMs? | Probablemente fusionados → verificar si hay múltiples triggers → dividir |
| 1b | ¿Hay >8 FPs en total? | Probablemente la HU es una épica → advertir al usuario: "Esta HU parece ser una épica (>8 FPs). Considere descomponerla antes de medir." Medir de todas formas pero señalar. |
| 2 | ¿Hay Exits sin Read previo ni Entry del mismo DG? | Falta un Read → agregar |
| 3 | ¿Hay DMs con justificación "se asume" / "típicamente"? | Probablemente inventados → eliminar si no hay base en FUR |
| 4 | ¿Hay múltiples E del mismo tipo en el mismo FP? | Probablemente son atributos del mismo DG → fusionar en 1 Entry |
| 5 | ¿Falta Exit de confirmación/error en operaciones con Write? | Agregar X(Confirmación) — convención determinística |
| 6 | ¿Se confundió Entry↔Read o Write↔Exit? | Verificar dirección: FU externo = E/X, storage = R/W |
| 7 | ¿Los nombres de DGs son consistentes con la terminología de la HU? | Normalizar con Regla N9 para repetibilidad |
| 8 | ¿Se aplicó la Tabla de Verbos Canónicos (N7)? | Verificar que la descomposición en FPs sea la canónica |
| 9 | ¿Los CFP por FP coinciden con los patrones de referencia? | CRUD base: Create=3, List=3, Update=4, Delete=4. Son valores baseline; desviaciones deben estar justificadas por la FUR (ver Regla de Extensión en crud-measurement-guide) |
| 10 | ¿"Gestionar" usa el baseline de 5 FPs (N8 v1.1: C, L, Detail, Update, D)? ¿La edición es dos pasos (Detail+Update) salvo inline? | Si no, corregir. Operaciones extra solo si la FUR las justifica |

Si se encuentran errores → **corregir y re-contar antes de continuar**.

#### 5c. Verificación de Trazabilidad

Para cada data movement:
- ¿La justificación apunta a algo **concreto** en la HU original?
- ¿O apunta a una **inferencia genérica**?

Contar:
- Justificaciones con base directa en la FUR: N₁
- Justificaciones con asunciones: N₂
- Ratio: N₂ / (N₁ + N₂)

Determinar **confidence level**:
| Ratio de asunciones | Confidence |
|---------------------|------------|
| 0% - 10% | HIGH |
| 11% - 30% | MEDIUM |
| > 30% | LOW |

Documentar resultado (este bloque compacto es el mismo en `liviano` y `completo` — Paso 3c. En
`completo`, añadir 1 línea extra por cada corrección/hallazgo no trivial explicando el porqué; en
`liviano`, el bloque solo basta):
```
AUTOVERIFICACIÓN:
- Estado: [PASS|CORRECTED]
- Verificación estructural: [{N}/{N} reglas pasadas]
- Verificación adversarial: [{N} items revisados, {N} errores encontrados y corregidos]
- Trazabilidad: [{N₂}/{N₁+N₂} justificaciones con asunciones]
- Confidence: [HIGH|MEDIUM|LOW]
- Correcciones aplicadas: [ninguna | detalle]
```

Importante: si `confidence` resulta `LOW` aquí, el FP debía haber escalado a `completo` (Paso 3c, señal
1) — si se midió en `liviano` sin saberlo de antemano, re-documentar `assumptions`/correcciones con el
detalle de `completo` antes de cerrar (no dejarlo a medias).

---

### Paso 6 — Generación del `measurement-input.json` (entrada del motor)

Emitir el artefacto **estructurado** `measurement-input.json`, conforme a
`../../schemas/measurement-input.schema.json`. Este, NO un número de CFP, es la salida de la skill.

Estructura:
```json
{
  "story_id": "{HU-ID}",
  "story_title": "{título}",
  "strategy_id": "{de la strategy}",
  "strategy_version": "{de la strategy}",
  "policy_version": "cosmic-policy-v1.1",
  "classification": { "is_zero_cfp": false, "category": null, "justification": "" },
  "functional_processes": [
    {
      "fp_id": "FP-01",
      "name": "{nombre}",
      "triggering_event": "{evento}",
      "functional_user_id": "{FU-xx de la strategy}",
      "pattern": "CRUD-Create",
      "primary_entity": "{Entidad}",
      "flags": { "uniqueness_validation": true },
      "report_sources": [],
      "extra_reads": [], "extra_writes": [], "extra_exits": [], "extra_entries": [],
      "custom_movements": [],
      "assumptions": "{si aplica}",
      "confidence": "HIGH",
      "evidence_refs": ["CA-001"]
    }
  ]
}
```

Para HU **0 CFP**: `classification.is_zero_cfp = true`, `category` ∈ {T,NF,UI,BF,DOC,REF} y
`functional_processes: []`.

**El CFP oficial y el documento humano** (`medicion-cosmic.md`) los produce el flujo posterior:
el motor calcula sobre este JSON, y el `medicion-cosmic.md` se **renderiza desde el resultado del
motor** (no desde los conteos advisory del Paso 4). El formato del documento humano está en
`templates/measurement-record.md`. Para apoyar la revisión, esta skill puede acompañar el JSON con
la tabla de FUR normalizadas (Paso 2), el chain-of-thought (Paso 4) y la autoverificación (Paso 5).


---

### Paso 6b — Declarar los juicios (`judgments`)

**REGLA DURA — cada juicio debe ser contestable POR SEPARADO.** Si elegir una opción de un juicio
condiciona la respuesta de otro, **no son dos juicios: es UNO**, y sus `options` son las combinaciones
coherentes. Medido en una corrida real: se declararon un `patron` y un `has_movement` que
resultaban incompatibles bajo el compilador, y el humano lo descubrió al contestarlos — gastando una ronda
entera solo para elegir un par válido.
En particular, un juicio `kind: patron` **cambia el modo de derivación** (p. ej. `fixed` → `custom`), y
todos los demás kinds se expresan *dentro* de un modo. Por eso **un `patron` no puede convivir con ningún
otro juicio del mismo criterio o FP**: `judgments-cli` lo rechaza. Si el modo está en discusión, las
preguntas que dependen del modo todavía no existen.
> Consecuencia que conviene tener presente al declararlo: un `patron` no se puede "aplicar" editando los
> facts — obliga a **re-derivarlos**, y eso cuesta una oleada completa (5-6 min medidos). Declaralo solo
> cuando la duda sea real.

**Obligatorio.** Además de los facts, declara **dónde tuviste que decidir algo que la HU no dice de forma
inequívoca**. No es una lista de todo lo que hiciste: es la lista de lo que **otra lectura razonable podría
haber resuelto distinto**.

Cada juicio va en el array `judgments` del criterio (facts `custom`) o del functional process (facts
`fixed`), con esta forma:

```json
{
  "judgment_id": "J-01",
  "kind": "movimiento",
  "question": "¿El sistema guarda el resultado del cálculo, o solo lo muestra en pantalla?",
  "options": ["Lo guarda", "Solo lo muestra"],
  "proposed": "Lo guarda",
  "why": "La historia dice \"se registra el resultado\" sin precisar si queda almacenado",
  "citation": { "source": "CA-04", "quote": "se registra el resultado" }
}
```

**Las cinco categorías (`kind`) — cerradas:**

| `kind` | Cuándo |
|---|---|
| `movimiento` | Dudaste de si un criterio produce un movimiento, o de su tipo (E/X/R/W) |
| `has_movement` | Dudaste de si el criterio cuenta o no cuenta |
| `patron` | Dos patrones canónicos encajaban y elegiste uno |
| `data_group` | El objeto no está en el diccionario y elegiste un nombre |
| `absorcion` | Dudaste de si algo se absorbe en otro movimiento o es propio |

> Por qué estas cinco y no más: sobre 5 mediciones reales con la rama A conservada, **el 100%** de las
> diferencias contra el resultado adjudicado cayó en estas categorías (15 en movimientos, 3 en
> `has_movement`, 9 solo en el nombre del data group). **Cero** en cobertura de criterios y **cero** en
> estructura de procesos. Un juicio que no encaja en ninguna probablemente no es un juicio de
> normalización.

**Reglas:**

1. **`proposed` es obligatorio y debe ser una de las `options`.** Siempre entregas tu mejor respuesta: una
   medición sin confirmar no se queda sin número, se queda sin confirmación. **Nunca** declares un juicio
   sin resolverlo por tu parte.
2. **`question` en lenguaje de negocio.** La contesta quien conoce el dominio, no quien mide. **Prohibido**
   usar: `movimiento`, `data group`, `CFP`, `PNF`, `boundary`, `functional process`, `Entry`, `Exit`. Si no
   sabes formularla sin esas palabras, la pregunta está mal planteada. El validador rechaza la jerga.
3. **`why` explica por qué hubo que decidir**, no por qué elegiste esa opción: qué le falta a la HU para
   que la respuesta fuera inequívoca.
4. **`judgment_id` único en todo el artefacto** (`J-01`, `J-02`…), no solo dentro del criterio.
5. **No declares lo que no es juicio.** Un movimiento que sale de un patrón canónico o de una cita literal

> **Qué cuenta como cita literal — la regla es mecánica, no de criterio.** Un `quote` tiene que ser una
> **subcadena contigua de UNA sola línea o viñeta** de `historia.md`. Se toleran las diferencias de
> formato (negritas, mayúsculas, espacios, enlaces markdown): el verificador ya las quita. **No** se
> tolera unir texto de dos líneas, ni empalmar fragmentos con `...`, ni aunque cada trozo sea cierto.
>
> Los criterios de este método son viñetas separadas (`- **Dado** …`, `- **Cuando** …`, `- **Entonces** …`).
> Fundir dos en una cita permitiría mezclar el "Cuando" de un escenario con el "Entonces" de otro, y por
> eso se rechaza. Si necesitas dos trozos, pon **dos citas**. Si no cabe en una línea, cita la que
> sostiene el hecho y usa `source` para señalar el escenario.
>
> Los `...` que aparecen en los ejemplos del corpus son abreviatura de prosa explicativa, **no** un
> modelo de cita: copiarlos es lo que hizo fallar 6 citas PNF de una corrida real (2026-09-21) y costó
> re-despachar la rama entera.
   inequívoca **no es un juicio**. Declararlo todo convierte la revisión en un formulario que nadie lee y
   destruye el valor del mecanismo.
6. Si no tuviste ninguna duda real, **omite `judgments`**. El campo es opcional.
7. **Resuélvelo tú, con su vía (`via` + `fundamento`).** Antes de fijar `proposed`, investiga en este orden
   (`reglas-autonomia-medicion.md`): **la HU manda** (`hu`: cita el criterio que lo decide); **el código o
   una medición publicada manda** (`codigo`: otra HU del proyecto ya medida, su `medicion-cosmic.json`, o el
   código de la feature; cita la ruta y el movimiento); **no sobrecontar** (`menor_riesgo`: entre dos
   lecturas defendibles, la que no agrega tamaño); tu mejor lectura sin otra base (`proposed`); y si exige
   una regla de negocio que nadie enuncia, la opción que menos mide (`provisional`). Escribe la vía en `via`
   y el sostén en `fundamento`. En modo autónomo nadie vuelve a contestar el juicio: la confirmación lo
   registra con tu vía y tu fundamento, así que lo que no investigues aquí no lo investiga nadie.
   ```json
   { "judgment_id": "J-02", "kind": "movimiento", "question": "…", "options": ["…", "…"],
     "proposed": "Solo lo muestra", "why": "…", "citation": { "source": "CA-04", "quote": "…" },
     "via": "codigo", "fundamento": "HU-056 ya cobra el registro de auditoría (medicion-cosmic.json, FP-02 W/Registro de Auditoría)" }
   ```

**Cuántos esperar:** en HUs complejas y ambiguas, del orden de 3-5. Si te salen más de 5, revisa si estás
declarando decisiones que en realidad las reglas ya resuelven.
---

## Reglas Globales

1. **Función pura y sin cálculo oficial**: No recordar mediciones previas. **No calcular el CFP oficial** — solo producir `measurement-input.json`; el motor determinístico calcula el CFP.
2. **No inventar**: Si la FUR no menciona algo, no agregarlo. Medir lo que está escrito.
3. **Chain-of-thought obligatorio**: Cada data movement tiene justificación trazable.
4. **Autoverificación obligatoria**: No entregar resultado sin completar las 3 sub-verificaciones del Paso 5.
5. **Consistencia terminológica**: Nombrar data groups exactamente como aparecen en la HU (Regla N9) para maximizar repetibilidad.
6. **Un data group = un objeto de interés**: No confundir campos con data groups.
7. **Confidence explícito**: Siempre declarar HIGH, MEDIUM o LOW con base en el ratio de asunciones.
8. **Clasificación antes de medición**: SIEMPRE ejecutar Paso 0 (zero-cfp-classification) antes de medir. No saltarlo.
9. **Patrones canónicos primero**: Antes de contar DMs manualmente, verificar si el FP encaja en un patrón canónico (CRUD o canonical-patterns). Si encaja, usar el patrón.
10. **Convenciones determinísticas (v1.1)**: Aplicar de forma consistente: edición de dos pasos (Detail+Update), R en Update/Delete solo con `validation_read`, Exit de Confirmación único, anti-doble-conteo del refresco, naming estándar.
11. **Nivel de rigor automático, no se pregunta (v1.2, Paso 3c)**: default `liviano` por FP (prosa mínima
    en Paso 4/5); escala a `completo` solo con señales concretas de riesgo (confidence LOW, regla de
    prevención sin resolver, medición delta) — nunca por elección del usuario ni por defecto. Lo que se
    cuenta (`pattern`/`primary_entity`/`flags`/`custom_movements`/`extra_*` + `evidence`) es idéntico en
    ambos niveles; solo cambia cuánta narración de auditoría se documenta alrededor.
12. **Sección `### Alcance y Continuidad` es vinculante (Regla N-ALCANCE)**: si `historia.md` la declara,
    sus afirmaciones de negocio sobre continuidad/alcance/identidad de entidad son autoritativas y
    gobiernan frontera/delta/identidad de entidad antes de razonar libremente sobre el resto de la HU.

## Convenciones de Medición (resumen para repetibilidad)

| Convención | Regla | Fuente |
|------------|-------|--------|
| "Gestionar X" → FPs | Por defecto **5 FPs**: C, L, Detail, Update, D (=15 CFP). Extender si FUR evidencia más | fur-normalization-rules N8 |
| Editar X → FPs | Por defecto **2 FPs**: Detail(recuperar) + Update(guardar) = 6. 1 FP solo si inline | crud-measurement-guide |
| Exit de Confirmación | 1 X(Confirmación) por FP con Write (éxito+error agrupados) | Esta SKILL, Paso 3b |
| Read en Create | Solo con flag `uniqueness_validation` | crud-measurement-guide |
| Read en Update/Delete | Solo con flag `validation_read` (NO por defecto) | crud-measurement-guide |
| Refresco de lista tras C/U/D | NO se cuenta (es el FP "Listar") | crud-measurement-guide |
| Data group naming | Sustantivo exacto de la HU en singular | fur-normalization-rules N9 |
| 0 CFP | Aplicar árbol de decisión de zero-cfp-classification | zero-cfp-classification |
| Patrón canónico | Usar si encaja, medir manualmente si no | canonical-patterns |

---

# 📄 FUENTE: cosmic/skills/cosmic-measure/references/zero-cfp-classification.md

# Clasificación de HUs sin Contenido Funcional (0 CFP)

> Referencia para el Paso 1 de `cosmic-measure`. Cargar SIEMPRE antes de medir.
> Esta clasificación es el primer filtro: determina si la HU tiene FUR medible o no.

---

## Principio ISO 19761

COSMIC mide exclusivamente **Functional User Requirements (FUR)** — requisitos que describen "qué" hace el software en términos de datos que entran, salen, se leen o se escriben. Si una HU no contiene FUR, su tamaño funcional es **0 CFP**.

Una HU con 0 CFP NO es un error: simplemente no contiene funcionalidad medible con COSMIC.

---

## Árbol de Decisión Determinístico

Aplicar este árbol **en orden**. La primera regla que aplique determina el resultado.

```
¿La HU describe movimiento de datos funcionales
(datos que cruzan boundary o van/vienen de persistent storage)?
│
├─ SÍ → MEDIBLE (continuar con normalización)
│
└─ NO → ¿La HU describe alguna de estas categorías?
         │
         ├─ Tarea técnica/infraestructura → 0 CFP (Categoría T)
         ├─ Requisito no funcional puro → 0 CFP (Categoría NF)
         ├─ Cambio cosmético de UI → 0 CFP (Categoría UI)
         ├─ Bug fix sin cambio funcional → 0 CFP (Categoría BF)
         ├─ Refactor de código sin cambio funcional → 0 CFP (Categoría REF)
         ├─ Cambio de valor de dato maestro/constante, sin nueva lógica → 0 CFP (Categoría DATA)
         ├─ Documentación/proceso → 0 CFP (Categoría DOC)
         ├─ Investigación/prueba de concepto/discovery (sin entregable de código) → 0 CFP (Categoría SPIKE)
         ├─ Solo verificar: agregar/ampliar pruebas automatizadas, o ejecutar una verificación
         │  (pentest, SAST/DAST, carga/rendimiento, accesibilidad) sin construir funcionalidad nueva → 0 CFP (Categoría TEST)
         └─ No está claro → Aplicar Test de Data Movement (abajo)
```

---

## Categorías de 0 CFP

### Categoría T — Tareas Técnicas / Infraestructura

**Regla**: Si la HU NO describe interacción con datos de negocio y SOLO describe trabajo técnico → **0 CFP**.

| Ejemplo de HU | 0 CFP? | Justificación |
|----------------|--------|---------------|
| "Configurar pipeline CI/CD" | ✅ 0 CFP | No hay FUR — es infraestructura |
| "Migrar base de datos a PostgreSQL 16" | ✅ 0 CFP | No cambia funcionalidad, es técnico |
| "Actualizar dependencias a última versión" | ✅ 0 CFP | No cambia FUR |
| "Configurar monitoring con Datadog" | ✅ 0 CFP | Monitoring no es FUR del usuario |
| "Crear ambiente de staging" | ✅ 0 CFP | Infraestructura |
| "Optimizar queries de la pantalla de pedidos" | ✅ 0 CFP | Performance, no cambia FUR |
| "Implementar Docker para el microservicio" | ✅ 0 CFP | Infraestructura |

### Categoría NF — Requisitos No Funcionales Puros

**Regla**: Si la HU describe SOLO requisitos de calidad sin cambiar los data movements → **0 CFP**.

| Ejemplo de HU | 0 CFP? | Justificación |
|----------------|--------|---------------|
| "La pantalla de búsqueda debe cargar en <2 segundos" | ✅ 0 CFP | Performance — no cambia DMs |
| "Implementar rate limiting en la API" | ✅ 0 CFP | Seguridad técnica sin FUR nueva |
| "Habilitar HTTPS en todos los endpoints" | ✅ 0 CFP | Seguridad de transporte |
| "El sistema debe soportar 1000 usuarios concurrentes" | ✅ 0 CFP | Escalabilidad |
| "Implementar backup automático de la base de datos" | ✅ 0 CFP | Operación, no FUR |
| "Agregar autenticación de 2 factores" | ❌ MEDIBLE | SÍ cambia DMs (nuevo Entry de código 2FA, nuevo Exit de solicitud) |

**Excepción**: Si un requisito "no funcional" AGREGA data movements nuevos (ej: 2FA agrega nuevo flujo de Entry de código + Exit de solicitud), entonces ES medible.

### Categoría UI — Cambios Cosméticos de UI

**Regla**: Si la HU cambia SOLO la presentación visual sin modificar qué datos se mueven → **0 CFP**.

| Ejemplo de HU | 0 CFP? | Justificación |
|----------------|--------|---------------|
| "Cambiar el color del botón de Guardar a verde" | ✅ 0 CFP | Cosmético — mismos DMs |
| "Reorganizar layout de la pantalla de inicio" | ✅ 0 CFP | Layout — mismos DMs |
| "Agregar tooltip a los campos del formulario" | ✅ 0 CFP | UI helper — no son DMs funcionales |
| "Hacer la tabla de pedidos responsive" | ✅ 0 CFP | Presentación — mismos DMs |
| "Agregar paginación a la lista de clientes" | ✅ 0 CFP | Mecanismo de UI — mismos data groups |
| "Agregar ordenamiento por columna a la tabla" | ✅ 0 CFP | Mecanismo de UI — mismos DMs |
| "Agregar nueva columna 'Fecha de creación' a la tabla de pedidos" | ❌ EVALUAR | Puede ser 0 CFP si el dato ya se lee, o puede requerir nuevo Read si el dato no estaba disponible |

**Test para cambios de UI ambiguos**: ¿El cambio requiere un data movement NUEVO (un Read, Entry, Exit o Write que no existía antes)? Si no → 0 CFP. Si sí → medir solo el delta.

### Categoría BF — Bug Fixes

**Regla**: Si la HU corrige un defecto sin agregar ni quitar data movements → **0 CFP**.

| Ejemplo de HU | 0 CFP? | Justificación |
|----------------|--------|---------------|
| "Corregir error en cálculo de IVA" | ✅ 0 CFP | El cálculo es procesamiento interno, los DMs no cambian |
| "Arreglar crash cuando se busca sin filtros" | ✅ 0 CFP | Bug — no cambia DMs |
| "Corregir validación de email que acepta formatos inválidos" | ✅ 0 CFP | Validación interna — no cambia DMs |
| "Arreglar que el reporte no muestra los datos del último mes" | ✅ 0 CFP | Los DMs ya existen, solo fallan |
| "Corregir bug: al eliminar un pedido no se eliminan las líneas" | ❌ EVALUAR | Si la eliminación de líneas implica un Write(Línea de Pedido) que no se contaba → puede agregar DMs |

### Categoría REF — Refactor de Código

**Regla**: Si la HU reestructura el **código del producto** (mejora de diseño, legibilidad, deuda técnica) **sin agregar, quitar ni modificar data movements** → **0 CFP**.

| Ejemplo de HU | 0 CFP? | Justificación |
|----------------|--------|---------------|
| "Refactorizar módulo de pagos" | ✅ 0 CFP | Reestructura código, mismos DMs |
| "Extraer la lógica de notificaciones a un servicio aparte" | ✅ 0 CFP | Reorganización interna, mismos DMs |
| "Renombrar variables y dividir funciones largas" | ✅ 0 CFP | Limpieza de código, no toca FUR |
| "Migrar el módulo de callbacks a async/await" | ✅ 0 CFP | Cambio de estilo interno, mismos DMs |
| "Refactorizar y de paso agregar exportación a Excel" | ❌ EVALUAR | La exportación nueva agrega DMs → medir solo ese delta |

**REF vs T** (ambas son 0 CFP — elegir la etiqueta correcta para trazabilidad):
- **REF** = reestructuración del **código fuente del producto** sin cambio funcional (renombrar, extraer, dividir, cambiar estilo/patrón interno).
- **T** = trabajo de **infraestructura/entorno** (CI/CD, contenedores, migración del motor de BD, dependencias, monitoring).

### Categoría DATA — Cambio de Valor de Dato Maestro / Constante

**Regla**: Si la HU cambia SOLO el **valor almacenado en persistent storage/configuración** de un dato maestro/constante que ya se lee y se muestra hoy por un movimiento existente (Entry/Exit/Read/Write que ya existía) — sin agregar, quitar ni modificar ningún data movement, y sin introducir lógica/branching nuevo — → **0 CFP, categoría DATA**.

**Gate obligatorio (aplicar ANTES de cualquier otra cosa — es lo que causó una confusión real DATA↔REF en validación interna del método, HU de cambio de un valor de configuración de negocio)**: ¿el valor que cambia vive en **persistent storage o tabla de configuración**, leído hoy por un Read/Entry/Exit COSMIC existente — o está **hardcodeado como constante en el código fuente** de la aplicación (sin ningún movimiento COSMIC que lo lea)?
- **Persistido y leído por un movimiento existente** → candidato a `DATA`.
- **Hardcodeado en código fuente, sin persistencia ni movimiento que lo lea** → **NUNCA `DATA`, aunque solo cambie el valor** → es `REF` (o `BF` si corrige un defecto). Cambiar una constante en código es una reestructuración/edición de código fuente, no un cambio de dato — aunque agregue branching nuevo (p. ej. una condición de vigencia por fecha), eso tampoco mueve la aguja: COSMIC no mide lógica interna, y la categoría 0-CFP se decide por **dónde vive el valor**, no por si agrega o no una condición.

| Ejemplo de HU | 0 CFP? | Categoría | Justificación |
|----------------|--------|-----------|---------------|
| "Renombrar el tipo de cotizante 34 (quitar 'amparado por póliza de salud' del nombre)" | ✅ 0 CFP | `DATA` | El nombre vive en `TEO_CONSTANTES` (persistent storage) y ya se lee/muestra hoy (dropdown, listado, detalle); solo cambia el valor almacenado, ningún E/X/R/W nuevo |
| "Actualizar el texto de un mensaje de error ya existente en la tabla de parámetros" | ✅ 0 CFP | `DATA` | El mensaje vive en tabla de parámetros y ya se lee/muestra hoy; solo cambia el contenido |
| "Ajustar el valor de una tasa/porcentaje en tabla de configuración (mismo cálculo, nuevo número)" | ✅ 0 CFP | `DATA` | El parámetro vive en tabla de configuración y ya se lee hoy; solo cambia el valor, no la fórmula ni los DMs |
| "Cambiar de 9 a 8.5 las horas laborables/día lunes-jueves desde una fecha de vigencia (constante hardcodeada en código, con nueva condición de fecha)" | ✅ 0 CFP | `REF`, **no** `DATA` | El valor NO vive en tabla ni config — es una constante en código fuente sin movimiento COSMIC que la lea. Aunque solo cambie "un valor" y aunque agregue branching por fecha, el gate obligatorio de arriba lo saca de `DATA`: es edición/reestructuración de código → `REF` |
| "Agregar un nuevo tipo de cotizante a la tabla de constantes" | ❌ EVALUAR | — | Si el nuevo registro requiere un Read/Write que antes no existía para ese caso → puede ser medible |
| "Cambiar el valor Y agregar una validación nueva sobre ese valor" | ❌ EVALUAR | — | La validación nueva puede ser lógica nueva → medir el delta (posible PNF, no CFP) |

**Test de distinción clave (aplicar DESPUÉS del gate obligatorio, solo si el valor sí vive en persistencia/config)**: ¿cambia el **algoritmo** en sí (nueva condición, nueva fórmula, nuevo branching) o solo los **parámetros/valores** que alimentan un algoritmo/lectura ya existente? Solo parámetros/valores nuevos → **DATA** (0 CFP). Lógica nueva → medible (evaluar como candidato PNF si aplica, no como CFP).

**DATA vs. UI vs. REF vs. BF** (todas 0 CFP — elegir la etiqueta correcta para trazabilidad y para que el tablero de productividad agrupe bien el trabajo técnico por categoría):
- **DATA** = cambia el **contenido/valor de un dato persistido** (fila de tabla, entrada de configuración) que un movimiento COSMIC ya lee, sin tocar código de negocio ni presentación.
- **UI** = cambia la **presentación visual** (color, layout, tooltip), sin tocar el dato ni el código de negocio.
- **REF** = reestructura o edita el **código fuente del producto** sin cambio funcional ni de datos — **incluye cambiar el valor de una constante hardcodeada en código** (no persistida), aunque agregue branching interno nuevo.
- **BF** = corrige un **defecto de comportamiento**, sin agregar/quitar data movements.

### Categoría DOC — Documentación y Procesos

**Regla**: Si la HU describe solo documentación, capacitación o procesos → **0 CFP**.

| Ejemplo de HU | 0 CFP? | Justificación |
|----------------|--------|---------------|
| "Documentar API con Swagger" | ✅ 0 CFP | Documentación |
| "Crear manual de usuario" | ✅ 0 CFP | Documentación |
| "Capacitar al equipo en el nuevo módulo" | ✅ 0 CFP | Proceso |
| "Definir estándares de código" | ✅ 0 CFP | Proceso |

### Categoría SPIKE — Investigación / Prueba de Concepto / Discovery

**Regla**: Si la HU describe **trabajo de descubrimiento cuyo entregable es conocimiento o una decisión** (no un cambio funcional, no funcional ni de código en producción) → **0 CFP, categoría SPIKE**.

| Ejemplo de HU | 0 CFP? | Justificación |
|----------------|--------|---------------|
| "Investigar la viabilidad de integrar el proveedor X" | ✅ 0 CFP | Discovery — entregable es una decisión, no código |
| "Prueba de concepto de la librería Y para gráficos" | ✅ 0 CFP | POC exploratorio, no deja funcionalidad en producción |
| "Spike técnico: comparar 3 enfoques de caché" | ✅ 0 CFP | Investigación time-boxed |
| "Analizar el impacto de migrar a la versión 2 de la API externa" | ✅ 0 CFP | Análisis, sin cambio de DMs |
| "Spike + implementar el enfoque elegido" | ❌ EVALUAR | La implementación resultante se mide aparte (COSMIC / PNF) — el spike puro es 0 CFP; el delta implementado, no |

**SPIKE vs T vs REF** (las tres son 0 CFP — elegir la etiqueta correcta para trazabilidad):
- **SPIKE** = descubrimiento/investigación cuyo resultado es conocimiento/decisión; **puede no dejar código** en el producto.
- **T** = trabajo de infraestructura/entorno **real y aplicado** (CI/CD, contenedores, dependencias).
- **REF** = reestructura/edita el **código fuente del producto** sin cambio funcional.

### Categoría TEST — Trabajo de Solo-Pruebas

**Regla**: Si la HU **agrega o amplía pruebas automatizadas** (unitarias, integración, e2e) **o ejecuta una verificación** (pentest, SAST/DAST, carga/rendimiento, accesibilidad) **sin construir funcionalidad nueva en el producto** → **0 CFP, categoría TEST**.

| Ejemplo de HU | 0 CFP? | Justificación |
|----------------|--------|---------------|
| "Agregar pruebas unitarias al módulo de pagos (sin tocar el módulo)" | ✅ 0 CFP | Código de verificación, no de producto |
| "Ampliar la cobertura de pruebas del checkout al 80%" | ✅ 0 CFP | Solo pruebas |
| "Crear suite e2e del flujo de onboarding" | ✅ 0 CFP | Pruebas, sin cambiar el producto |
| "Corregir un bug encontrado y agregar la prueba de regresión" | ❌ EVALUAR | La corrección del bug es BF; la prueba acompaña. Clasificar por el cambio de producto (BF), no TEST |
| "Verificar seguridad con pentest y remediar los hallazgos críticos/altos antes de producción" | ✅ 0 CFP | Verificación ejecutada por un equipo/herramienta externa; la remediación corrige el producto ya medido (BF) |
| "Prueba de carga 3x del volumen esperado y ajuste hasta cumplir los tiempos" | ✅ 0 CFP | Verificación de rendimiento; el ajuste no agrega movimientos |
| "Construir en la solución un módulo para registrar y seguir hallazgos de seguridad" | ❌ MEDIBLE | El producto gana pantallas y datos persistidos propios: eso sí es funcionalidad |

**Verificación ≠ funcionalidad** (piloto ISA 2026-11-02: HU-091 pentest 0→12 CFP, HU-090 prueba de carga 0→5). Una HU
de pentest, SAST/DAST, prueba de carga o de accesibilidad describe estados de hallazgos ("Abierto", "Remediado",
"Reabierto"), puertas "Cumple/No cumple", informes y firmas. **Eso vive en las herramientas y los documentos de la
verificación** (matriz de hallazgos, informe del pentester, tablero de la herramienta; la strategy suele listarlas en
`out_of_boundary_systems`), **no en el producto**: no son procesos funcionales ni movimientos. Clasificar TEST salvo
que la HU pida **explícitamente** que la solución (sus pantallas, su API, su base de datos) registre o muestre esos
datos; en ese caso se mide solo esa parte. Las correcciones que salgan de la verificación son BF/REF del producto ya
medido (PNF-5), no CFP nuevos. Si dudas, declara el juicio de modo (`kind: patron`: ¿medible o TEST?) con la cita que lo decide.

**TEST vs REF vs BF** (todas 0 CFP):
- **TEST** = agrega/amplía **pruebas** (código de verificación) o **ejecuta una verificación** (pentest, carga, accesibilidad), sin construir funcionalidad nueva.
- **REF** = reestructura el **código del producto** sin cambio funcional.
- **BF** = corrige **comportamiento** del producto.

> **Nota (aditivo, sin bump de policy):** SPIKE (8ª) y TEST (9ª) se añadieron de forma aditiva; ninguna medición previa cambia. Ver `cosmic/policy/rules/zero-cfp-categories.json` (`changelog_spike_additive`, `changelog_test_additive`).

---

## Test de Data Movement (para casos ambiguos)

Cuando una HU no cae claramente en ninguna categoría, aplicar este test:

1. **¿Puedo identificar al menos 1 Entry o 1 Exit?** (datos cruzando boundary)
   - NO → **0 CFP**
   - SÍ → continuar

2. **¿Esos datos representan un data group funcional nuevo o modificado?**
   - NO (son los mismos datos con diferente presentación) → **0 CFP**
   - SÍ → **MEDIBLE** — continuar con normalización

3. **¿El cambio agrega/quita/modifica data movements respecto a la funcionalidad existente?**
   - NO (mismos E/X/R/W, solo cambia procesamiento interno) → **0 CFP**
   - SÍ → **MEDIBLE** — medir solo el delta de data movements

---

## Regla de Documentación Obligatoria

Para cada HU clasificada como 0 CFP, documentar:

```
| HU_ID | Título | Clasificación | Categoría | Justificación breve |
|-------|--------|---------------|-----------|---------------------|
| HU-XX | "..." | 0 CFP | T/NF/UI/BF/REF/DATA/DOC/SPIKE/TEST | "No contiene FUR: es [descripción]" |
```

Esto asegura trazabilidad y que la decisión de 0 CFP no sea arbitraria.

---

## Errores Comunes en Clasificación

| Error | Corrección |
|-------|------------|
| Clasificar como 0 CFP una HU que agrega un campo nuevo que es data group distinto | Si es data group nuevo → medible (al menos 1 DM nuevo) |
| Clasificar como medible una HU de refactoring | Refactoring no cambia FUR → 0 CFP (Categoría REF) |
| Etiquetar un refactor de código como `T` (o al revés) | `REF` = código del producto; `T` = infraestructura/entorno. Ambas 0 CFP, pero la etiqueta debe ser estable |
| Etiquetar un cambio de valor de dato maestro/constante como `UI` (caso real: renombrar un tipo de cotizante) | `UI` es solo presentación visual (color, layout); un cambio de **contenido** de un dato ya existente es `DATA`, no `UI` — importa para que el tablero de productividad agrupe bien el trabajo 0 CFP por categoría |
| Etiquetar como `DATA` el cambio de una **constante hardcodeada en código** (caso real divergente: cambio de horas laborables/día, constante en código con fecha de vigencia) | `DATA` requiere que el valor viva en persistencia/config leído por un movimiento COSMIC existente. Si el valor está solo en código fuente (sin persistencia), es `REF` — aplicar SIEMPRE el gate obligatorio de la sección DATA antes de etiquetar |
| Clasificar como medible un cambio de performance | Performance no cambia DMs → 0 CFP |
| Clasificar como 0 CFP una integración nueva | Integración nueva = nuevos E/X → medible |
| Cambiar la clasificación entre mediciones | Aplicar el árbol de decisión determinístico → resultado estable |

---

# 📄 FUENTE: cosmic/skills/cosmic-measure/references/fur-normalization-rules.md

# Reglas de Normalización de FUR

> Referencia para el Paso 2 de `cosmic-measure`. Cargar cuando se normalizan las historias de usuario.

---

## Objetivo

Convertir una historia de usuario (en cualquier formato) a **FUR normalizadas en formato COSMIC**: un conjunto de functional processes, cada uno con un triggering event claro y un functional user identificado.

---

## Principio de Normalización

Una FUR normalizada COSMIC responde a 3 preguntas:
1. **¿Quién?** — Qué functional user desencadena el proceso
2. **¿Qué evento?** — Qué triggering event inicia el proceso
3. **¿Qué hace?** — Qué data movements se ejecutan como respuesta

---

## Reglas de Normalización

### Regla N1: Un triggering event = un functional process
> Si una historia de usuario describe múltiples acciones independientes desencadenadas por eventos diferentes, cada una es un **functional process separado**.

**Ejemplo — Historia con múltiples FPs**:
> "Como administrador quiero gestionar usuarios: crear, editar, eliminar y consultar la lista de usuarios."

Esto son **5 functional processes** (la edición son DOS triggering events: recuperar y guardar):
| FP | Triggering Event | FU |
|----|------------------|----|
| FP-01 | Admin envía formulario de creación de usuario | Admin |
| FP-02 | Admin abre la lista de usuarios | Admin |
| FP-03 | Admin solicita editar un usuario (recuperar-para-editar) | Admin |
| FP-04 | Admin envía el formulario de edición (guardar) | Admin |
| FP-05 | Admin confirma eliminación de usuario | Admin |

### Regla N2: No fusionar procesos con diferentes triggers
> Incluso si los procesos operan sobre el mismo data group, si tienen triggering events distintos, son FPs separados.

**Anti-patrón**: Contar "Gestión de usuarios" como 1 solo FP con E=4, X=4, R=4, W=3. Incorrecto: son 5 FPs (la edición son dos: recuperar + guardar).

### Regla N3: No dividir un proceso unitario en múltiples FPs
> Si una historia describe un flujo único con un solo trigger (ej: "usuario crea un pedido"), es 1 functional process aunque tenga muchos data movements.

**Anti-patrón**: Dividir "Crear pedido" en: FP-01 "Ingresar datos", FP-02 "Validar datos", FP-03 "Guardar pedido". Incorrecto: todo es 1 FP porque tiene 1 triggering event.

### Regla N4: Criterios de aceptación pueden revelar FPs adicionales
> Los criterios de aceptación de una historia de usuario pueden describir functional processes adicionales que no son obvios en el título.

**Ejemplo**:
> Título: "Como usuario quiero crear un pedido"
> CA1: "Dado que ingreso los datos del pedido, cuando presiono Crear, entonces se guarda el pedido y se muestra confirmación"
> CA2: "Dado que ya existe un pedido con el mismo producto, cuando intento crear, entonces se muestra un mensaje de advertencia con la opción de continuar o cancelar"

CA1 y CA2 describen el **mismo functional process** (mismo trigger: usuario presiona Crear). CA2 es un flujo alternativo del mismo FP.

### Regla N5: Historia vaga = hacer explícito lo implícito
> Si la historia es vaga o de alto nivel (típico en propuestas comerciales), hacer explícito lo que está implícito PERO marcar las asunciones.

**Ejemplo vago**:
> "El sistema debe permitir la gestión de clientes"

Normalización (baseline v1.1 = 5 FPs = 15 CFP):
| FP | Triggering Event | Patrón | Asunción |
|----|------------------|--------|----------|
| FP-01 | Crear nuevo cliente | CRUD-Create | Implícito en "gestión" |
| FP-02 | Consultar lista de clientes | CRUD-List | Implícito en "gestión" |
| FP-03 | Recuperar cliente para edición | CRUD-Detail | Edición de dos pasos |
| FP-04 | Guardar cambios del cliente | CRUD-Update | Edición de dos pasos |
| FP-05 | Eliminar cliente | CRUD-Delete | Implícito en "gestión" |

**Confidence**: MEDIUM (se asume CRUD estándar de dos pasos por "gestión"). Un "Ver detalle" de solo lectura aparte se añade solo si la FUR lo menciona.

### Regla N6: No inventar funcionalidad no mencionada
> Si la FUR no menciona una funcionalidad (ej: auditoría, logs, notificaciones), NO agregarla a la normalización.

**Anti-patrón**: "Como el sistema necesita auditoría, agrego FP para registrar log de cambios". NO — eso es requisito no funcional a menos que la HU lo pida explícitamente.

---

## Formatos de Entrada Soportados

### Formato 1: Historia de usuario clásica
```
Como [rol] quiero [acción] para [beneficio]
Criterios de aceptación:
- Dado [contexto] cuando [acción] entonces [resultado]
```

**Normalización**: Extraer el trigger del "quiero [acción]", el FU del "Como [rol]". Los CAs pueden revelar FPs adicionales o flujos alternativos del mismo FP.

### Formato 2: Requisito funcional en prosa
```
El sistema debe permitir [funcionalidad]. Los datos incluyen [campos].
El usuario puede [acciones]. El resultado se muestra en [pantalla/reporte].
```

**Normalización**: Identificar cada verbo de acción como potencial triggering event. Agrupar por trigger.

### Formato 3: Épica de alto nivel (propuesta comercial)
```
Módulo de [nombre]: [descripción general de funcionalidad]
```

**Normalización**: Descomponer en functional processes usando el dominio. Marcar como "approximate" si no hay suficiente detalle. Confidence = LOW o MEDIUM.

### Formato 4: Mockup o wireframe (descripción textual)
```
Pantalla de [nombre]: muestra [datos], permite [acciones], tiene [botones]
```

**Normalización**: Cada acción (botón, formulario) es un potencial triggering event. Cada sección de datos mostrados implica Reads + Exits.

---

## Output de Normalización

Tabla de FUR normalizadas:

| FUR_ID | Triggering Event | Functional User | Descripción | Asunciones |
|--------|-----------------|-----------------|-------------|------------|
| FP-01 | Usuario envía formulario de creación | Usuario final | Crear nuevo registro | Ninguna |
| FP-02 | Usuario hace clic en "Editar" y envía cambios | Usuario final | Modificar registro existente | Se asume que hay pantalla de edición |

### Regla N7: Tabla de Verbos Canónicos — Descomposición Determinística

> Para maximizar repetibilidad, usar esta tabla como referencia canónica de cuántos FPs genera cada verbo o patrón de HU. Aplicar SIEMPRE de forma consistente.

| Verbo / Patrón en la HU | Descomposición en FPs | # FPs | Referencia |
|--------------------------|----------------------|-------|------------|
| "Gestionar X" / "Administrar X" | Crear + Listar + Detail(recuperar-editar) + Update(guardar) + Eliminar | **5** (por defecto, =15 CFP) | crud-measurement-guide.md |
| "CRUD de X" | Crear + Listar + Detail(recuperar-editar) + Update(guardar) + Eliminar | **5** (por defecto) | crud-measurement-guide.md |
| "Gestionar X" + operaciones adicionales en FUR | baseline 5 + [Ver-detalle solo lectura / Export / Aprobación …] | **5 + N** | crud-measurement-guide.md |
| "Crear X" / "Registrar X" / "Agregar X" | Crear | **1** | crud-measurement-guide.md |
| "Editar X" / "Modificar X" / "Actualizar X" | Recuperar-para-editar (Detail) + Guardar (Update) | **2** (dos pasos, =6 CFP) | crud-measurement-guide.md |
| "Eliminar X" / "Borrar X" / "Dar de baja X" | Eliminar | **1** | crud-measurement-guide.md |
| "Consultar X" / "Listar X" / "Buscar X" | Listar/Buscar | **1** | canonical-patterns.md P1 |
| "Ver detalle de X" / "Ver información de X" | Ver detalle | **1** | canonical-patterns.md P2 |
| "Generar reporte de X" / "Dashboard de X" | Reporte | **1** | canonical-patterns.md P3 |
| "Importar X" / "Cargar archivo de X" | Importar | **1** | canonical-patterns.md P4 |
| "Exportar X" / "Descargar X como CSV/Excel" | Exportar | **1** | canonical-patterns.md P5 |
| "Login" / "Autenticar" / "Iniciar sesión" | Autenticación | **1** | canonical-patterns.md P6 |
| "Aprobar X" / "Rechazar X" / "Cambiar estado" | Aprobación/Estado | **1** | canonical-patterns.md P7 |

**Regla de desambiguación**: Si una HU contiene múltiples verbos de esta tabla → contar como FPs separados SOLO si cada verbo tiene un triggering event distinto.

**Ejemplo**:
- "Crear y listar clientes" → 2 FPs (triggers distintos: enviar formulario vs abrir lista)
- "Crear cliente y mostrar confirmación" → 1 FP (la confirmación es un Exit dentro del mismo FP de crear)

### Regla N8: "Gestionar" = Por defecto 5 FPs (baseline v1.1)

> El verbo "gestionar" o "administrar" **sin calificadores adicionales** se descompone por defecto en
> **5 functional processes** (baseline = 15 CFP): Crear, Listar, **Recuperar-para-editar (Detail)**,
> **Guardar (Update)**, Eliminar.
>
> - El par Detail+Update modela la edición de **dos pasos** (regla de triggering event). El Detail
>   ya cubre "ver el registro".
> - Si la HU dice "gestionar" y no da más detalle → 5 FPs, confidence MEDIUM, asunción "se asume CRUD estándar de dos pasos".
> - Añadir FPs extra (Ver-detalle de SOLO lectura aparte, exportar, importar, aprobar…) SOLO si la FUR los evidencia, con justificación trazable.
> - Si la HU dice explícitamente edición **inline/inmediata** → Update es 1 FP (no Detail+Update) → baseline 4 FPs.
> - Confidence sube a HIGH si la FUR detalla explícitamente las operaciones incluidas.

**Justificación ISO**: Cada triggering event distinto = 1 FP. "Abrir para editar" y "guardar" son dos
eventos → dos FPs (Detail + Update). El baseline de 5 es la convención para "gestionar" sin calificadores.

### Regla N9: Convenciones de Naming para Data Groups

> Para maximizar repetibilidad, aplicar estas convenciones al nombrar data groups:

0. **PRIMERO: el diccionario canónico del proyecto manda.** La Measurement Strategy que recibes trae
   `data_group_dictionary` — la lista de entidades canónicas del dominio, ya acordadas. **Si el objeto que
   vas a nombrar corresponde a una entrada de esa lista, usa el nombre EXACTO del diccionario**, aunque la
   HU lo llame de otra forma. Las convenciones 1-3 de abajo aplican solo a objetos que **no** están en el
   diccionario.
   > Por qué va primero: sin esta regla, dos normalizaciones independientes de la misma HU nombran el mismo
   > objeto distinto según cómo lo mencione el texto ("ENFICC PNDC" / "ENFICC CALCULADA" /
   > "EnficcNonDispatched" — mismo objeto, tres corridas, tres nombres). Esa diferencia no aporta nada y
   > obliga a un humano a resolverla. El diccionario ya la tenía resuelta; solo faltaba mirarlo.
   > Si el objeto NO está en el diccionario, **no lo inventes ahí**: nómbralo con las reglas 1-3 y el
   > compilador pedirá la decisión de alias o la ampliación de la strategy.
1. **Usar el sustantivo exacto de la HU en singular** (solo si no está en el diccionario): Si la HU dice
   "clientes" → data group = "Cliente"
2. **No usar sinónimos**: Si la HU dice "Cliente" no renombrar a "Usuario" o "Persona"
3. **Usar la forma más específica**: Si la HU dice "pedido" y "línea de pedido" → 2 data groups: "Pedido" + "Línea de Pedido"
4. **Data groups estándar** (usar estos nombres exactos cuando apliquen):
   - `Confirmación` — para mensajes de éxito/error al usuario
   - `Filtro` — para criterios de búsqueda
   - `Identificador` — para selección de un registro (clic, ID)
   - `Credenciales` — para login
   - `Señal de ejecución` — para triggers temporales (scheduler)
5. **No inventar data groups**: Solo nombrar data groups que aparecen en la FUR o son necesarios por las reglas COSMIC (ej: Confirmación para Exit de feedback)

### Regla N10: Lecturas de configuración simple — absorbidas en el movimiento que las usa

> Un Read COSMIC independiente aplica cuando el CA presenta la entidad recuperada como **dato principal**
> del proceso. Una lectura de configuración incidental (parámetro de sistema, tabla de config, flag) que
> soporta otro movimiento **se absorbe** en ese movimiento — no genera un Read propio.

| Tipo de lectura | Decisión | Ejemplo |
|---|---|---|
| Entidad que el CA describe como objeto funcional del proceso | **Read independiente** | CA-6: "leer licencias activas para detectar removidas" → `R[Licencia]` |
| Lectura que determina cuál rama de cálculo/negocio se ejecuta (no solo error) | **Read independiente** | "se evalúa si la condición X se cumple... para decidir si aplica la fórmula A o la fórmula B" → decide la rama de cálculo → `R[Parámetro de Decisión]` cuenta |
| Verificación de existencia de un registro secundario que condiciona un Read/Write posterior | **Read independiente** | "si la entidad principal tiene un registro asociado en la actividad Y... este valor se debe almacenar y mostrar" → `R[Actividad]` cuenta, y su `W[Actividad]` correspondiente no se puede omitir si el Read se cuenta |
| Parámetro/config de soporte para un Exit o cálculo | **Absorbido** | CA-12: "enviar a destinatarios del parámetro EMAIL_X" → `R[Parámetro]` se absorbe en `X[Notificación]` |
| 1–2 valores de umbral o flag on/off | **Absorbido** | Leer `MAX_REINTENTOS` para la lógica de retry → no es Read |

**Test MECÁNICO (aplicar en este orden — no es un juicio cualitativo libre):**
1. ¿El CA/Escenario de la FUR dedica una **rama de error, de validación de reglas de negocio, o de
   verificación de existencia, explícita y propia**, a este dato — es decir, el resultado de leerlo decide
   qué fórmula/flujo se ejecuta después, o si corresponde leer/escribir un registro secundario? (p. ej.
   "si no existe el parámetro, lanza error indicando...", "se evalúa si la entidad declaró X para decidir
   Y", "si la entidad tiene un registro en la actividad... se debe almacenar y mostrar") →
   **Read independiente** — la lectura tiene un resultado funcional observable propio (el camino de error,
   la rama de negocio, o el gate de existencia), distinto del movimiento al que da soporte. Ejemplo real
   (validación interna del método): "obtiene el ID del archivo desde la tabla `parametro`... si no existe el
   parámetro, lanza error" → `R[Parámetro]` cuenta. Mismo criterio cuando una lectura decide entre dos
   ramas de cálculo alternativas, o cuando otra lectura decide si corresponde poblar un registro
   secundario → ambas cuentan como Read independiente (y, si el CA describe además la escritura
   correspondiente, esa escritura no se puede omitir solo porque el Read no tenía "rama de error" en el
   sentido estricto).
2. Si NO hay rama de error/validación/negocio/existencia propia para este parámetro específico →
   **Absorbido** en el movimiento al que sirve de soporte. Ejemplo real (validación interna del método):
   "obtiene los destinatarios del parámetro EMAIL_X" sin rama de error propia → se absorbe en `X[Notificación]`.
3. **Regla de desambate MECÁNICA** (solo si el paso 1 no da un sí/no claro): contar, a partir del propio
   texto de la FUR, cuántos registros y cuántos campos de esa entidad usa el FP.
   - ¿La lectura devuelve **una colección/lista de registros** (más de 1), o el proceso usa **3 o más
     campos** de la entidad? → **Read independiente**. Es un objeto de datos que el proceso consume como
     tal, no un parámetro puntual (ver fila "Entidad que el CA describe como objeto funcional" de la
     tabla de arriba).
   - ¿La lectura devuelve **un único registro** del que el proceso usa **1–2 campos** (umbral, flag,
     valor de configuración)? → **Absorbido** (ver fila "1–2 valores de umbral o flag on/off").
   - Si ninguno de los dos conteos es claro con el texto disponible (p. ej. la FUR no dice cuántos campos
     se usan): declarar `confidence: LOW` en ese movimiento y documentar en `assumptions` el conteo
     asumido — no dejar la decisión sin traza. Este paso 3 es el ÚLTIMO recurso, no el primero — el
     paso 1 (rama de error explícita) es mecánico y debe aplicarse antes.

### Regla N12: Atributos de entidades relacionadas (JOIN) en Reporte/Exportación — absorbidos en la entidad primaria

> Fuente empírica (validación interna del método): divergencia real 4 vs. 5 vs. 6 CFP en normalizaciones
> independientes de una HU de exportación de un registro tabular, causada precisamente por esta
> ambigüedad no cubierta por N10 (que solo trata lecturas de CONFIGURACIÓN, no de entidades de negocio
> relacionadas).

Un patrón `Report`/`Export` frecuentemente enriquece cada fila de la entidad primaria con atributos
obtenidos por JOIN de una entidad relacionada (p. ej. nombre/cédula del empleado, nombre del cliente).
**Regla:** ese atributo se **absorbe** en el `R[entidad_primaria]` — **NO** genera un `R[EntidadRelacionada]`
independiente — salvo que la FUR trate la entidad relacionada como un **objeto de interés propio y
filtrable/seleccionable** dentro de ESTE mismo proceso (con su propio criterio de búsqueda, identificador
de selección, o acción independiente sobre ella).

| Situación | Decisión | Ejemplo |
|---|---|---|
| Atributo de otra tabla mostrado como columna de la fila exportada (vía JOIN), sin filtro/acción propia sobre esa entidad en este FP | **Absorbido en `R[entidad_primaria]`** | Nombre/cédula del empleado y nombre del cliente en cada fila de un registro exportado → NO se agrega `R[Empleado]` ni `R[Cliente]` |
| La FUR permite filtrar/seleccionar por esa entidad relacionada, o el CA la presenta como el objeto que el proceso recupera (no solo un atributo de otro) | **Read independiente** | "Buscar auxilios de un cliente específico" (filtro por Cliente) → sí justifica `R[Cliente]` |

**Test rápido (aplicar en este orden):**
1. ¿La FUR permite seleccionar/filtrar/actuar sobre la entidad relacionada de forma independiente en este
   mismo FP? Sí → Read independiente. No → seguir al paso 2.
2. ¿El atributo aparece como columna/campo de la fila de la entidad primaria (aunque la implementación lo
   obtenga vía JOIN)? Sí → absorbido en `R[entidad_primaria]`. No inventar un Read por cada tabla que la
   consulta SQL toca — COSMIC cuenta objetos de interés funcionales, no tablas físicas.

### Regla N13: Precedencia patrón canónico vs. `Custom` — probar patrones antes de caer a `Custom`

> Fuente empírica (validación interna del método, caso de sincronización con un sistema externo):
> divergencia estructural — una corrida oficial midió el FP como
> `Custom`, una corrida one-shot independiente lo midió como `Import` (mismo CFP total por coincidencia,
> pero distinta estructura/nombres de movimientos — el tipo de divergencia que rompe la comparabilidad
> entre HUs y la reproducibilidad del `result_hash`). `Custom` reduce la repetibilidad (Regla general ya
> vigente: "preferir siempre un patrón canónico sobre `Custom`") — esta regla la hace **mecánica**: un
> checklist de precedencia, no un juicio libre de "a mí me parece que no encaja".

**Test MECÁNICO — antes de declarar `pattern: "Custom"`, probar cada candidato en este orden. Usar el
primero cuya "forma de movimientos esperada" calce con los movimientos que la FUR realmente describe:**

1. **¿El FP recibe datos externos (archivo/API/mensaje) y los persiste como entidad propia del
   sistema?** → candidato `Import`. Forma esperada: `E[Archivo/Datos] → (R[Entidad] solo si hay
   validación) → W[Entidad] → X[Resultado]`. Si los movimientos de la FUR calzan con esta forma (aunque
   falte el Read opcional) → usar `Import`, NO `Custom`.
2. **¿El FP toma entidades ya persistidas y las entrega en un formato/archivo de salida, sin persistir
   nada nuevo?** → candidato `Export`. Forma esperada: `E[Parámetros] → R[Entidad] → X[Archivo]`. Si
   calza → usar `Export`, NO `Custom`.
3. **¿El FP consulta y presenta datos consolidados de una o más fuentes sin persistir nada?** →
   candidato `Report`. Forma esperada: `E[Parámetros] → R[Entidad₁] → R[Entidad₂]... → X[Reporte]`.
4. **¿El FP cambia el estado de una entidad dentro de un workflow (aprobar/rechazar/transicionar)?** →
   candidato `Approval`.
5. **¿El FP dispara un mensaje/notificación como resultado principal (no como efecto secundario de
   otro movimiento)?** → candidato `Notification`.
6. Repetir contra `CRUD-Create`/`CRUD-Update`/`CRUD-Delete`/`CRUD-List`/`CRUD-Detail`/`Login` si la FUR
   sugiere alguna de esas formas.
7. **Solo si NINGÚN patrón de los pasos 1-6 calza la forma de movimientos** (no solo "el nombre del
   proceso no usa la palabra exacta del patrón" — lo que importa es la FORMA E/X/R/W, no el verbo) →
   `Custom`, documentando en `assumptions` cuáles patrones se descartaron y por qué.

**Señal de alarma:** si dos patrones candidatos calzan igual de bien (p. ej. `Import` y `Custom` con
los mismos movimientos), es exactamente el caso de sincronización externa citado arriba — resolver
SIEMPRE a favor del patrón canónico (paso 1-6 antes que `Custom`), nunca al revés, porque el patrón es
100% determinista en el motor y `Custom` no.

**Por qué `Custom` no se puede volver determinista con más reglas (validación empírica interna del
método):** al probar un compilador de reglas ejecutables contra un caso real que legítimamente llega al
paso 7 (ningún patrón canónico calza), la divergencia entre corridas independientes no vino de nombres mal
canonicalizados ni de citas inventadas —eso sí se resuelve con reglas— sino de dos juicios sin forma fija
a verificar: cuántos triggering events distintos tiene el proceso (atomización) y si un requerimiento dado
aporta un movimiento COSMIC nuevo, se absorbe en uno ya contado, o no aplica a COSMIC. Un patrón canónico
tiene una forma de movimientos fija contra la cual verificar mecánicamente la extracción; `Custom`, por
definición, no la tiene. **Consecuencia:** cuando de verdad se llega a `Custom` (tras agotar los pasos
1-6), la atomización y la identificación de movimientos por criterio de aceptación requieren confirmación
humana explícita — no se automatizan ni se delegan a una sola corrida — precisamente porque es la forma de
proceso que el método no puede verificar mecánicamente.

### Regla N14: No redeclarar como `extra_*` lo que el patrón ya cuenta para la entidad principal

> Fuente empírica (validación interna del método, mismo caso de sincronización externa de N13): 5
> normalizaciones independientes (todas ya usando `Import` por N13)
> dieron CFP **15, 16, 17, 17, 17** — no por el patrón (convergió), sino porque algunas declararon un
> `extra_reads`/`extra_entries` con `data_group` = la entidad principal, duplicando lo que
> el patrón `Import` YA representa en su movimiento base o condicional para esa misma entidad.

**Regla:** antes de agregar un `extra_reads`/`extra_writes`/`extra_exits`/`extra_entries` cuyo
`data_group` sea **la entidad principal** (`primary_entity`) o describa conceptualmente "recibir/validar
los datos de la entidad que el patrón ya importa/gestiona", verificar primero si el patrón ya lo cubre:

1. **Movimientos con sustitución `$entity`** (ver `canonical-patterns.md`: p. ej. `Import` tiene
   `W[$entity]` base y `R[$entity]` condicional con `uniqueness_validation`): si necesitas un R/W sobre
   la entidad principal, usa el **flag correspondiente del patrón** (`uniqueness_validation`,
   `validation_read`, etc.) — **no** declares un `extra_reads`/`extra_writes` aparte con el mismo
   `data_group` que `primary_entity`. El motor ya detecta mecánicamente este caso
   (`EXTRA_DUPLICATES_ENTITY_MOVEMENT`), pero es más barato no cometerlo que corregirlo después.
2. **Movimientos con nombre fijo que YA representan a la entidad, aunque el nombre no sea el de la
   entidad** (p. ej. `Import` tiene `E[Archivo]` base — ese Entry **ya es** "recibir los datos externos
   de la entidad que se va a importar", aunque el `data_group` literal sea genérico `"Archivo"`, no
   `"Licencia"`). Este caso el motor **no** lo detecta mecánicamente (los nombres no coinciden
   textualmente) — depende de que la IA lo reconozca: **no** agregues un `extra_entries` con
   `data_group = primary_entity` para "la entidad que se está recibiendo/importando" — esa recepción
   YA es el Entry base del patrón. Sí agrega un extra si es una entidad **distinta** de la que se
   importa (p. ej. una consulta a `Usuario` para hacer match, o a `Identidad SAML` para enriquecer —
   ambas correctas y ya presentes en las 5 corridas del caso citado arriba).
3. **Test rápido:** si tu `extra_*` propuesto usa el mismo `data_group` que `primary_entity`, pregúntate
   "¿esto describe la MISMA recepción/escritura/validación que el patrón ya nombra (aunque con otro
   `data_group` literal como `Archivo`/`Resultado`), o es un movimiento genuinamente adicional sobre esa
   misma entidad en un momento distinto del proceso?" Si es lo primero → no lo agregues, el patrón ya lo
   cuenta. Si es lo segundo → decláralo, pero documenta en `assumptions` por qué es adicional y no el
   mismo movimiento.

### Regla N11: FU-PS solo es actor R/W — no puede ser triggering user

> `FU-PS` (Persistent storage / base de datos) tiene rol `R+W` en la strategy — es el actor de escritura
> y lectura persistente, no un actor que inicia procesos. Asignar `functional_user_id: "FU-PS"` como
> triggering user de un FP es semánticamente incorrecto.

- **Scheduler / tarea programada sin FU-Scheduler definido:** usar el FU humano responsable como
  workaround (ej. FU-03) y documentar la limitación en `assumptions`. El trigger es el evento temporal,
  no el storage.
- **Proceso iniciado por una "lectura de DB":** la lectura es el primer *movimiento* del FP, no el
  triggering event. El trigger es siempre externo: usuario, scheduler, mensaje entrante, otro sistema.
- **Proceso encadenado automáticamente dentro de una ejecución programada — la frase "Como [rol]" de la
  HU tiene PRECEDENCIA sobre inferir el FU del paso humano que disparó el proceso padre.** Fuente
  empírica (validación interna del método): una HU declara explícitamente "Como sistema de asignaciones
  (proceso automático)" pero una lectura basada en el paso humano que dispara el proceso padre del que
  ESTE proceso se encadena llevó a usar `FU-02` en una medición y `FU-08` (Scheduler) en dos
  normalizaciones independientes posteriores.
  **Regla:** si la HU declara su actor como "sistema"/"proceso automático" en su frase "Como [rol]",
  usar el FU de tipo Sistema/Scheduler correspondiente — el paso humano dispara el proceso padre (o el
  batch completo), no necesariamente cada sub-proceso encadenado dentro de él. Solo usar el FU humano si
  la HU explícitamente atribuye la acción a ese rol humano en su frase "Como [rol]".

### Regla N15: El triggering event sin payload propio es un Entry aparte — no lo reemplaza el Entry de datos que el proceso obtiene después

> Fuente empírica (validación interna del método, mismo caso de sincronización externa de N13/N14): 5
> normalizaciones independientes (2 FPs: uno disparado por scheduler,
> otro por clic de usuario) dieron consistentemente **15 CFP**, frente a los **17 CFP** de la medición
> oficial sellada — las 5 usaron el patrón `Import` correctamente (N13) y los mismos extras, pero ninguna
> declaró un Entry para el disparador mismo, solo para el payload que el proceso obtiene después (llamada
> a la API externa de GitHub). La medición oficial sí lo cuenta: `Señal de ejecución` en el FP automático,
> `Solicitud de sincronización` en el FP manual — uno por cada uno de los 2 FPs, +2 CFP en total.

> Todo functional process COSMIC debe **empezar** con un Entry que cruza el boundary desde el functional
> user que dispara el trigger. Si el triggering event **no trae consigo** el data group de negocio que el
> proceso usará como entrada principal — porque el proceso, ya en marcha, hace una llamada o consulta
> **separada** para obtenerlo (p. ej., un scheduler dispara el proceso y ESTE llama después a una API
> externa) — el trigger es un Entry **propio y adicional**, distinto del Entry que trae ese payload.

**Test MECÁNICO (aplicar al identificar el triggering event de cada FP, antes de resolver el patrón):**
1. ¿El dato que el proceso usa como entrada principal (el payload — p. ej., el archivo/registro que
   `Import`/`Custom` procesa) **llega en la misma interacción** que dispara el proceso (p. ej., "el usuario
   sube un archivo", "el usuario envía el formulario con los datos")? → el Entry de ese payload YA es el
   trigger — **un solo Entry**, no agregar uno adicional.
2. ¿El trigger es un evento **temporal** (scheduler/cron/tarea programada) o una acción **explícita** de un
   actor (clic en un botón "Ejecutar"/"Sincronizar", comando) que **NO trae consigo** ese payload — el
   proceso lo obtiene DESPUÉS, en una interacción separada (llamada a servicio externo, consulta a otro
   sistema)? → el trigger es un **Entry propio, adicional** al Entry del payload:
   - Trigger temporal (scheduler/cron) → data group estándar `Señal de ejecución` (Regla N9).
   - Trigger de acción explícita de un actor → data group descriptivo de la solicitud (p. ej.
     `Solicitud de sincronización`) — no reusar el nombre de la entidad principal.
3. Este Entry del trigger **no sustituye** al Entry base de datos del patrón (p. ej. `E[Archivo]` de
   `Import`) — son movimientos distintos: uno es la señal/solicitud que arranca el proceso, el otro es el
   payload de datos que el proceso obtiene después. Ambos cuentan si ambos aplican.
4. Aplica típicamente a patrones `Import`/`Custom` disparados por scheduler o por una acción de
   "ejecutar/sincronizar" sin datos propios adjuntos a la solicitud — NO aplica a un `CRUD-Create`/formulario
   típico, donde el Entry del formulario ya es simultáneamente el trigger y el payload (paso 1).

### Regla N16: Vista adicional de datos ya obtenidos — ¿mismo FP o FP propio?

> Fuente empírica (validación interna del método, batería holdout 2026-08-08): una HU con un FP "Ver
> Paso X" (Report) y un botón separado "Ver gráfica" de los mismos datos generó 9 CFP en 4/5
> normalizaciones ciegas (sin FP propio para la gráfica) y 13 en 1/5 (con FP propio) — divergencia real
> sobre si una segunda forma de PRESENTAR datos ya leídos, accesible mediante su propia acción de
> usuario, es el mismo Functional Process o uno nuevo. Ninguna regla existente (N1-N15) resolvía este
> caso: N1-N3 hablan de triggering events distintos en general, pero no dan un test específico para
> "misma data, presentación alternativa".

**Regla:** una vista adicional de datos que un FP YA obtuvo (gráfica, mapa, timeline, vista resumida,
descarga en otro formato) es un **Functional Process propio** si tiene su **propio triggering event**
distinguible — el usuario ejecuta una acción separada (clic en un botón/pestaña/enlace propio) para
verla, potencialmente en un momento distinto de cuando vio la vista principal. Es **el mismo FP** (un
Exit adicional dentro del mismo proceso, no un FP aparte) solo si se renderiza automáticamente junto con
la vista principal, sin que el usuario dispare una acción propia para obtenerla.

**Test mecánico (aplicar por cada vista/formato adicional mencionado en la FUR):**
1. ¿La FUR describe un botón, pestaña, enlace o acción explícita y separada para acceder a esta vista
   (p. ej. "botón Ver gráfica", "pestaña de mapa", "opción Exportar")? → **FP propio**. Aplica la Regla
   N13 (precedencia de patrón canónico) sobre este FP nuevo — normalmente `Report` (si es solo
   visualización) o `Export` (si genera un archivo). El Read de los datos puede ser el mismo movimiento
   que el FP principal ya usa (mismo `data_group`) — no se duplica el Read si es literalmente la misma
   consulta, pero el Exit de la vista nueva SÍ cuenta, y el FP necesita su propio Entry/trigger.
   **Esta no-duplicación del Read es la ÚNICA excepción del método a la regla general "COSMIC no
   deduplica movimientos entre FPs distintos" (decisión del dueño del método al resolver esta
   contradicción, Fase 1 del plan de repetibilidad) — acotada estrictamente a este escenario preciso:
   vista adicional de solo lectura sobre el MISMO `data_group` que el FP principal ya lee, sin ninguna
   transformación/filtro propio. NO se extiende por analogía a ningún otro patrón** (p. ej. el paso
   "Guardar" después de un "Detail" SIGUE sin heredar el Read del Detail — Regla 8/`validation_read` —,
   y dos FPs Custom que casualmente lean la misma tabla por razones de negocio distintas SIGUEN
   contando cada uno su propio Read).
2. ¿La FUR describe la vista adicional como parte del mismo render/carga que la vista principal, sin
   mencionar una acción propia del usuario para obtenerla (p. ej. "la pantalla muestra la tabla y junto a
   ella un resumen visual")? → **mismo FP** — el Exit de esa vista se agrega al FP existente, no crea uno
   nuevo.
3. Si la FUR no aclara si hay una acción separada o no → `confidence: LOW`, documentar la ambigüedad en
   `assumptions` — no asumir "mismo FP" por defecto solo porque simplifica el conteo (ver ejemplo empírico
   arriba: el default implícito "es solo re-presentación" fue la lectura minoritaria, no la mayoritaria,
   cuando 4/5 corridas independientes SÍ encontraron una acción propia mencionada en la FUR).

**Aplica también a**: "Descargar Excel"/"Exportar PDF" de datos ya mostrados en pantalla (ya cubierto
implícitamente por la Regla N7, patrón `Export`, como FP propio — N16 lo hace explícito para el caso más
ambiguo de "otra vista de solo visualización", no solo exportación a archivo).

### Regla N-ALCANCE: la sección `### Alcance y Continuidad` de la historia es VINCULANTE, no una pista más

> Fuente empírica (validación interna del método): una historia declaraba explícitamente que una nueva
> variante de una entidad no era un objeto de negocio nuevo, sino una reindexación de una entidad ya
> medida, distinguida solo por un atributo discriminador. De 5 normalizaciones ciegas independientes, 4
> llegaron solas a la conclusión correcta apoyándose en esa frase (Regla N-REKEY, abajo) — pero 1 de 5 la
> ignoró y midió la variante como entidad nueva, con un CFP muchas veces mayor que el resto (rango >7x).
> La frase estaba en prosa libre, sin ninguna instrucción que le diera más peso que el resto del texto de
> la HU — era una pista entre muchas, no una restricción.

**Regla:** si `historia.md` trae una sección de alcance/continuidad de negocio — por convención del
template, encabezado `### Alcance y Continuidad` (placeholder `{{scope_and_continuity_notes}}`; aceptar
también encabezados que contengan las palabras "Alcance" y/o "Continuidad" para HUs con formato distinto,
p. ej. legado) — sus afirmaciones sobre continuidad/alcance/identidad de entidades son **AUTORITATIVAS**:
no se ponderan contra el resto de la HU como una pista más — dan la respuesta directamente para el punto
que gobiernan, salvo contradicción textual explícita en otra parte de la HU (ver abajo).

**Sin esta sección, o presente pero vacía / con el placeholder sin rellenar / "N/A" / "Ninguno":** CERO
cambio de comportamiento — se sigue razonando con las reglas normales (N1-N15, N-REKEY) sobre el resto
del texto, exactamente como hoy. Esto NO exige que la HU tenga la sección; solo cambia el PESO cuando sí
la tiene.

**Qué gobierna cada tipo de afirmación (aplicar como gate ANTES del paso normal correspondiente):**

| Afirmación (lenguaje de negocio) | Gobierna | Efecto vinculante |
|---|---|---|
| "Esta funcionalidad extiende el proceso X ya existente" | Regla de medición delta (Paso 2) | Fija QUÉ proceso se extiende (identidad/frontera) — **NO exime por sí sola de la cita verificable**. Sin `PRIOR_MEASUREMENT_SEARCH: found` con path citado (ver SKILL.md Paso 2 y `decision-tables.md` fila N-DELTA), medir X **COMPLETO** igual, aunque la HU declare continuidad. Corregido 2026-08-10 (Punto 1 de `auditoria-implementacion-repetibilidad-medicion-historias.md`): antes esta fila decía "medir SOLO movimientos nuevos/modificados", lo que leído solo (sin la regla de SKILL.md) sugería que la mera declaración ya bastaba para delta — contradiciendo el default "completo, salvo cita" que SKILL.md fija como obligatorio |
| "El sistema Y está fuera del alcance, solo nos integramos con él" | Paso 0 (frontera) + Paso 2 (patrón/extra_*) | Y no es functional user ni entidad interna a medir; el intercambio con Y se modela como Entry/Exit hacia/desde Y |
| "La clasificación Z es un atributo nuevo de la entidad existente W, no una entidad distinta" | Regla N9 + Regla N-REKEY | Z es campo de `primary_entity = W`; no crear data group/FP propio para Z salvo movimiento genuinamente nuevo declarado |

**Contradicción textual explícita** (un CA u otra sección afirma literalmente lo contrario — no silencio
ni omisión): no resolver a ciegas a favor de ninguna → `confidence: LOW`, citar ambos pasajes en
`assumptions`, señalar explícitamente para revisión humana (step-05) cuál prevalece. Mismo tratamiento
que N-REKEY punto 3.

**Origen de la afirmación (`origen: po_confirmado` vs. `llm_inferido`, si `historia.md` lo declara):** una
afirmación `po_confirmado` (el PO la vio y aceptó al crear la HU) se aplica sin más trámite. Una
afirmación `llm_inferido` (el LLM de creación de la HU la dedujo sin que nadie la validara — típico en
identidad de entidad, donde por diseño nunca se pregunta al PO) sigue siendo vinculante para esta
medición, pero además se marca en `assumptions` para que step-05 la confirme una sola vez con el revisor
(no en cada corrida) antes de tratarla como definitiva a futuro — evita fijar de forma determinista una
inferencia equivocada nunca revisada por un humano. Si `historia.md` no declara `origen` (HU sin este
campo, legado) → tratar como si fuera `llm_inferido` (más conservador: pedir la confirmación en step-05).

**Test mecánico (aplicar ANTES de Paso 0, y de nuevo antes del sub-paso de Paso 2 que corresponda):**
1. ¿Existe la sección (encabezado con "Alcance" y/o "Continuidad")? No, o vacía/placeholder → seguir
   reglas normales, no mencionar N-ALCANCE en `assumptions`.
2. Para cada afirmación de la sección: identificar su tipo (tabla arriba) y aplicarla en el paso que
   gobierna, ANTES de razonar libremente sobre el resto de la HU para esa decisión específica.
3. ¿Hay contradicción textual explícita? → tratar como arriba.

### Regla N-REKEY: nueva clave de partición de una entidad ya medida no es un objeto de interés nuevo

> Fuente empírica (validación interna del método): 5 normalizaciones ciegas independientes de la misma
> historia dieron un rango de más de 7x en CFP. Al pedir explícitamente a cada corrida que declarara su
> conclusión sobre "¿es esta variante un objeto de negocio nuevo o solo una reindexación técnica de uno
> ya existente?", **4 de 5 corridas llegaron solas a la conclusión correcta** apoyándose en que la propia
> historia declaraba que la variante compartía identificador con la entidad madre y se distinguía solo
> por un atributo discriminador — y de ahí dedujeron correctamente que aplicar el mismo Read/Write/Exit
> ya contado a una nueva clave de partición no es un movimiento nuevo (mismo principio ya vigente de "la
> cardinalidad de registros no genera CFP", aplicado aquí a "cardinalidad de variantes/particiones" en
> vez de "cardinalidad de filas"). Solo 1 de 5 no aplicó este razonamiento y modeló cada aspecto de la
> variante como un movimiento nuevo propio, multiplicando el CFP varias veces frente al resto.

**Regla:** cuando una HU introduce una nueva forma de **particionar/reindexar** una entidad ya medida en
otro FP/HU (una nueva columna discriminadora, un nuevo valor de un atributo existente, una nueva
combinación de claves), por defecto es la **misma entidad** — el Read/Write/Exit que ya existe para ella
se sigue contando una sola vez, sin importar cuántas particiones/variantes reciba (Regla general COSMIC:
el tamaño funcional no escala con volumen/cardinalidad de instancias).

**Test mecánico (aplicar por cada criterio de aceptación de la variante, no a la HU completa):**
1. ¿La HU declara explícitamente que la variante "no es un objeto nuevo" / "comparte identificador con"
   / "se distingue solo por" un atributo discriminador? → tratar como la misma entidad (regla de arriba)
   para todos los movimientos que ya existían. (Si esta declaración vive en la sección `### Alcance y
   Continuidad`, ver Regla N-ALCANCE arriba — es vinculante, no solo una pista a considerar.)
2. Para CADA movimiento que el criterio describe sobre esa variante: ¿el functional process/trigger al
   que se engancha (el que ya existía antes de esta HU) YA ejecutaba este tipo de movimiento (mismo
   type+data_group) para la entidad madre? → **0 CFP delta** (mismo Read/Write/Exit, nueva clave).
2b. ¿El movimiento es genuinamente nuevo — el FP/trigger existente **nunca** disparaba este
   Read/Write/Exit antes de esta HU, y ahora sí lo hace específicamente por la variante? → **cuenta**
   como movimiento nuevo (o `extra_*` sobre el patrón existente, o un FP propio si el trigger también es
   nuevo). Ejemplo genérico: "al eliminar la variante, deshabilitar explícitamente un campo asociado" —
   el FP de eliminación ya existía, pero nunca escribía ese campo antes → el Write nuevo cuenta.
   **Orden con N-DELTA (Punto 1, auditoría 2026-08-10, cierra una secuencia que antes solo un ejemplo
   resolvía implícitamente sin regla general — ver fixture `592635-N-ALCANCE`):** N-REKEY decide primero,
   **por movimiento**, si algo es genuinamente nuevo (2b) o ya se contaba (2, 0 CFP). N-DELTA
   (`decision-tables.md`) entra DESPUÉS, y solo sobre el FP/patrón que CONTIENE ese movimiento nuevo — no
   sobre la HU completa —: decide si el resto de la estructura de ese FP (el E/X mínimo del patrón, no
   solo el movimiento marcado 2b) se cuenta completo (`not_found`) o se omite (`found`, con cita). Los
   movimientos que N-REKEY ya resolvió como 0 CFP (paso 2) NO vuelven a evaluarse por N-DELTA — ya están
   cerrados.
3. Si la HU NO declara explícitamente si la variante es objeto nuevo o reindexación → no asumir
   automáticamente 0 CFP: aplicar el test 2/2b igual, y si el resultado sigue sin ser claro, declarar
   `confidence: LOW` documentando la duda en `assumptions` — no hay heurística sin evidencia textual para
   resolverlo a ciegas.

**Contraejemplo empírico — nombre compartido NO es lo mismo que atributo discriminador (validación interna
del método, un caso real con 2 "cards"/valores de resultado que comparten un prefijo de nombre y
reemplazan 1 valor único anterior):** 1 de 5 corridas independientes colapsó ambos en un solo data group
("mismo prefijo de nombre → misma entidad reindexada por el sufijo"), las otras 4 los modelaron como 2
data groups distintos. Aplicando el test correctamente: la HU **no** declaraba explícitamente que ambos
"comparten identificador y se distinguen solo por un atributo" (paso 1 no aplica) → corresponde el paso
2/2b, no el colapso automático. Además, un valor como "Suficiente" vs. "Insuficiente" no es una partición
técnica (como una página, un rango de fecha, o un estado de workflow) — es una **clasificación de
resultado de negocio** con su propia regla de cálculo (cada una tiene su propia fórmula/condición de cuándo
aplica). **Señal de alarma:** si dos "variantes" comparten un prefijo textual pero cada una tiene una
condición de negocio o fórmula propia que la otra no tiene, NO son la misma entidad reindexada — son 2 data
groups distintos, sin importar cuánto se parezcan los nombres. Compartir nombre/prefijo es una pista débil;
compartir identificador y carecer de regla de negocio propia (lo que el test exige explícitamente) es la
única base válida para N-REKEY.

---

### Convención "FU-PENDING" — marcador único cuando el Functional User real no existe en la Strategy

> Fuente empírica (validación interna del método): dos normalizaciones ciegas independientes (A y A')
> detectaron correctamente que una historia necesita un Functional User (dispositivo) que la Measurement
> Strategy no cataloga, pero cada una inventó un marcador temporal distinto. Ambas corridas tenían razón
> sobre el problema de fondo (falta ampliar la strategy), pero el motor no puede reconocer que es la
> MISMA señal si los nombres no coinciden — cada nombre distinto parece un error de input distinto, no
> la misma causa raíz repetida.

**Regla:** cuando un FP necesita un actor/sistema que NO existe en `functional_users` de la Measurement
Strategy, usar SIEMPRE el marcador literal `FU-PENDING` (nunca un nombre descriptivo inventado) como
`functional_user_id`, y documentar en `assumptions` qué actor real hace falta y por qué (ej. "requiere un
FU para el dispositivo que expone esta funcionalidad, no catalogado en la strategy vigente — usar
FU-PENDING hasta que el Arquitecto la actualice"). El motor rechaza `FU-PENDING` con
`PENDING_STRATEGY_UPDATE` (sigue siendo `ERROR` — no se inventa CFP sin strategy), pero de forma
**consistente y reconocible** entre corridas, en vez de un error distinto por cada nombre inventado.

---

## Checklist Post-Normalización

- [ ] ¿Cada FP tiene exactamente 1 triggering event?
- [ ] ¿Cada FP tiene un functional user identificado de la Measurement Strategy?
- [ ] ¿No hay FPs fusionados (múltiples triggers en 1 FP)?
- [ ] ¿No hay FPs artificialmente divididos (1 trigger en múltiples FPs)?
- [ ] ¿Las asunciones están explícitamente documentadas?
- [ ] ¿No hay funcionalidad inventada que no esté en la FUR original?
- [ ] ¿Se aplicó la Tabla de Verbos Canónicos (N7) de forma consistente?
- [ ] ¿"Gestionar" usa el baseline de 5 FPs (N8 v1.1: C, L, Detail, Update, D)? Si hay más, ¿la FUR los justifica?
- [ ] ¿La edición se modeló como dos pasos (Detail + Update), salvo edición inline explícita?
- [ ] ¿Los data groups usan naming estándar (N9)?
- [ ] ¿Hay R de tabla de config/parámetro que soporten un Exit o cálculo, SIN rama de error/negocio/existencia propia? → absorber (N10)
- [ ] ¿Hay una lectura que decide qué rama de negocio se ejecuta, o si corresponde leer/escribir un registro secundario (verificación de existencia)? → Read independiente, y su Write correspondiente no se omite (N10)
- [ ] ¿Hay atributos de una entidad relacionada (JOIN) mostrados como columna de la entidad primaria en un Reporte/Exportación? → absorber en `R[entidad_primaria]`, no crear `R[EntidadRelacionada]` salvo filtro/selección independiente (N12)
- [ ] ¿El `functional_user_id` de algún FP es `FU-PS`? → incorrecto, FU-PS es storage no triggering actor (N11)
- [ ] ¿La HU declara su actor como "sistema"/"proceso automático" en su frase "Como [rol]"? → usar el FU de tipo Sistema/Scheduler, no el FU humano que dispara el proceso padre (N11)
- [ ] ¿El FP lo dispara un scheduler o una acción explícita ("ejecutar"/"sincronizar") que NO trae el payload consigo (el proceso lo obtiene después de otra fuente)? → agregar el Entry propio del trigger (`Señal de ejecución`/`Solicitud de X`), ADEMÁS del Entry del payload (N15)
- [ ] ¿La FUR menciona una vista adicional (gráfica, mapa, otro formato) de datos que otro FP ya obtiene? → ¿tiene su propia acción de usuario para acceder a ella? Sí → FP propio. No (se renderiza junto con la vista principal) → mismo FP, Exit adicional (N16)
- [ ] ¿La HU introduce una nueva partición/variante/clave de una entidad ya medida en otro FP/HU? → aplicar N-REKEY: 0 CFP salvo movimiento genuinamente nuevo (el FP existente nunca lo ejecutaba)
- [ ] ¿El FP necesita un Functional User que NO existe en la Measurement Strategy? → usar el marcador único `FU-PENDING` (nunca un nombre inventado distinto en cada corrida) y documentar en `assumptions` qué actor real hace falta
- [ ] ¿`historia.md` tiene sección `### Alcance y Continuidad` (o encabezado con "Alcance"/"Continuidad")? → sus afirmaciones son vinculantes (N-ALCANCE), aplicarlas ANTES de razonar libremente sobre frontera/delta/identidad de entidad. Si el `origen` es `llm_inferido` (o no se declara), documentarlo en `assumptions` para confirmación en step-05
- [ ] ¿Hay disparadores que solo cambian los PARÁMETROS de una consulta que ya es un FP (filtrar, ordenar, paginar, actualizar, reintentar tras error, limpiar filtros, atajo que pre-aplica un filtro)? → mismo FP de consulta, no FPs propios (N18). Solo es FP propio si lee o muestra datos distintos
- [ ] ¿Dos disparadores distintos (otro usuario, otro sistema, un temporizador, un reintento) arrancan el mismo procesamiento? → un solo FP; el disparador adicional solo suma su Entry si trae datos nuevos (N19)
- [ ] ¿La HU cambia un proceso que otra HU ya midió (está en `prior_measurements`)? → solo cuenta lo que cambia: lo que sigue vigente sin cambios va con `prior_measurement`, lo cambiado con `change: modified`, la Entry disparadora sin cambio con `change: unchanged` (N20)

### Regla N18: interacciones sobre una consulta — mismo proceso, otros parámetros

> Fuente empírica (piloto ISA, 2026-10-29, HU-018 "Consultar mis solicitudes"): con un riel, la extracción
> declaró 9 procesos — abrir el listado, filtrar, buscar, **ordenar, cambiar de página, clic en un contador,
> Actualizar, Reintentar y Limpiar filtros**. Los seis marcados repetían exactamente
> `E/Solicitud · R/Solicitud · R/Autorización · X/Solicitud` (24 de 42 CFP) y "filtrar" era el mismo listado
> con criterios (5 CFP más). Ningún juicio lo cuestionó y la estimación de ventas de la misma HU fue de 12 CFP.

**Regla:** filtrar, ordenar, paginar, refrescar, reintentar tras un error y limpiar filtros son **la misma
consulta con otros parámetros**. Los parámetros (criterios, orden, página) viajan en la Entry del proceso
de consulta; no son procesos funcionales nuevos aunque cada uno tenga su propio botón. Un atajo que
pre-aplica un filtro (contador, chip, pestaña de estado) también es la misma consulta.

**Test mecánico (por cada disparador candidato sobre un listado o una búsqueda):**
1. ¿Lee algún grupo de datos que la consulta base NO lee, o muestra algún grupo de datos que la consulta
   base NO muestra? (p. ej. buscar por número de ticket lee `Ticket`; exportar produce un archivo) →
   **FP propio** (aplica N16 si es otra presentación de los mismos datos).
2. ¿Escribe algo? (guardar un filtro favorito, marcar como leído) → **FP propio**: la escritura es nueva.
3. Si no lee, no muestra y no escribe nada distinto → **mismo FP**. Sus criterios de aceptación se cubren
   con `coverage_resolution: current_movement` apuntando a la Entry o al Read de la consulta base.

**Distinta de N16:** N16 trata otra **presentación** de datos ya obtenidos (gráfica, mapa) — otro Exit con
otra estructura. N18 trata la **misma** presentación con otros parámetros — ningún movimiento nuevo.

**Juicio obligatorio con un riel:** si la HU describe la interacción con lenguaje que podría leerse como un
proceso aparte (botón propio, mensaje propio), declarar un juicio `kind: movimiento` con las opciones
"Es la misma consulta con otros criterios" / "Es una acción distinta que obtiene otros datos", citando el
criterio. La revisión vuelve a señalarlo si dos procesos sin escrituras repiten las mismas lecturas y
salidas (`variante_de_consulta`).

### Regla N19: el mismo procesamiento con otro disparador es UN proceso

Un proceso funcional se identifica por lo que hace, no por quién o qué lo arranca. Si la HU describe el
mismo procesamiento (mismas lecturas, mismas escrituras, mismas salidas, misma regla) arrancado por
disparadores distintos (otro usuario funcional, un sistema externo, un temporizador, un reintento
programado, un nuevo ciclo de datos), se modela **un solo proceso**:

1. El proceso lo identifica el primer disparador que la HU describe; su Entry es la disparadora.
2. Los demás disparadores no son procesos aparte: sus criterios se cubren con
   `coverage_resolution: current_movement` hacia la Entry disparadora de ese proceso.
3. Un disparador adicional solo suma su propia Entry si trae un grupo de datos que el proceso no recibe
   por ningún otro lado (`role: processing`).

**Test mecánico:** ¿los dos disparadores producen las mismas lecturas, escrituras y salidas? Sí → N19.
Si uno lee, escribe o muestra algo que el otro no → procesos distintos. **Crear y modificar** (o
cualquier par donde la regla de negocio cambia) son procesos distintos aunque toquen los mismos datos.

**Relación con N17:** un relanzamiento que re-ejecuta el mismo cómputo es el caso típico de N19: no se
cuenta como proceso aparte con su procesamiento heredado. La revisión pregunta por todo par de procesos
de la HU que escriben, con la misma forma y otro disparador (`mismo_procesamiento`), y la verificación
V9 exige que quede fusionado o justificado con una cita. Dos consultas con otros criterios de entrada no
son N19: son consultas distintas, o la misma consulta con otros parámetros (N18).

### Regla N20: mejora de un proceso ya medido — solo cuenta lo que cambia

Es la expresión en facts de la Regla de medición delta (`SKILL.md`, fila N-DELTA de
`decision-tables.md`). Aplica cuando la HU cambia un proceso que **otra HU ya midió** y esa medición
está en `prior_measurements` del contexto confirmado (es la cita `found`):

- Movimiento que esta HU **no cambia** → no se declara como movimiento: su criterio lleva
  `has_movement: false` y `coverage_resolution: prior_measurement` hacia la HU base (`reference_id`,
  `fp_id`, `movement`).
- Movimiento que esta HU **cambia** (otros datos, otra regla, otro destino) → se declara con
  `change: modified` y la cita del cambio. Cuenta aunque la HU base también lo cuente.
- Movimiento **nuevo** en el proceso existente → se declara normal (`change: new` opcional).
- La **Entry disparadora** del proceso existente, si esta HU no la cambia → se declara con
  `change: unchanged`: identifica el proceso pero no suma. Exige al menos un criterio del proceso con
  `prior_measurement` (si no, el compilador lo rechaza).

El proceso de una mejora puede quedar con **un solo movimiento**: el tamaño mínimo de un cambio es 1. Si
la HU no cambia ningún movimiento del proceso (todo sigue vigente sin cambios), el proceso entero se
cubre con la medición base y no suma.

Sin la medición base en `prior_measurements` (la cita `not_found`), N20 no aplica: se mide el proceso
completo (regla "completo, salvo cita").

### Regla N17: relanzar un proceso hereda su procesamiento, no su trigger original

> **Conteo:** desde la Regla N19, un relanzamiento que re-ejecuta el mismo cómputo es el mismo proceso con
> otro disparador. `execution_semantics: replay` sigue identificando la ruta, pero la revisión lo fusiona
> con su primario (pregunta `mismo_procesamiento`). Lo de abajo sigue vigente para distinguir un replay
> genuino de una acción independiente sobre la misma entidad (N17-GUARD).

Cuando un evento independiente vuelve a ejecutar un cálculo o proceso completo (`re-lanzar`, `recalcular`,
`reprocesar`), modelar la ruta con `execution_semantics: replay` y
`replays_context_trigger_id`. Cada movimiento de facts declara `role`:

- `triggering_entry`: la Entry que inicia ese FP; no se hereda en el replay.
- `processing`: todo E/X/R/W ejecutado por el proceso; se hereda mecánicamente en el replay.

El replay conserva su propia Entry disparadora y recibe todos los movimientos de procesamiento del FP
primario. No es válido reducir un relanzamiento completo a `E solicitud + W resultado` si el proceso
primario también lee, integra o expone datos.

**Prueba obligatoria antes de marcar `replay` (N17-GUARD):** `execution_semantics: replay` es SOLO para un
disparador que vuelve a ejecutar el MISMO cómputo del primario — produce, por definición, los mismos
Read/Write/Exit. Antes de declararlo replay, responder: *"¿este disparador re-corre el cálculo completo del
primario (re-lee las mismas fuentes, re-integra, re-escribe los mismos data groups)?"*

- **SÍ** → es replay. Hereda el procesamiento. Ejemplo real (caso real): **C9 "Se permitirá re-lanzar el
  cálculo sobrescribiendo el resultado"** — re-ejecuta el batch entero → `replay` de C0.
- **NO** → NO es replay, aunque toque la misma entidad. Es un proceso funcional propio (modelar como
  `primary` con SUS movimientos reales) o un movimiento ya contado (absorber vía `coverage_resolution
  current_movement`). Ejemplo real (caso real): **C5 "se debe permitir editar el valor de ENFICC"** — una
  edición manual escribe UN valor entrado a mano; NO re-lee Declaración de Parámetros, NO llama a MDC, NO
  recalcula. Marcarlo `replay` infla el FP con ~8–10 CFP heredados que la HU no describe (esto ocurrió en la
  octava medición: 30 CFP en vez de ~20–22). Modelar C5 como proceso `primary` propio (E[valor editado] +
  W[ENFICC]) o absorber en el Write ya contado.

**Guard-rail del compilador (V8):** el compilador COSMIC ya no hereda movimientos de replay en silencio.
Cuando un `replay` heredaría ≥1 movimiento de procesamiento, exige una decisión confirmada
`replay-inheritance:{story_id}:{context_trigger_id}` (origen `po_confirmado`) en el registro; si no existe,
detiene el flujo con un `PENDING_NORMALIZATION_DECISION` que lista los movimientos y el CFP que se sumaría.
Confirmar esa decisión SOLO para replays genuinos (test N17-GUARD = SÍ). Si el compilador la pide para algo
que en realidad no re-ejecuta el cómputo, la corrección es arreglar los facts (quitar `replay`), no
confirmar la herencia.

---

# 📄 FUENTE: cosmic/skills/cosmic-measure/references/crud-measurement-guide.md

# Guía de Medición CRUD con COSMIC

> Referencia para el Paso 4 de `cosmic-measure`. Cargar cuando la HU involucra operaciones CRUD.

---

## Principio

CRUD (Create, Read, Update, Delete) es el patrón más frecuente en historias de usuario. Cada operación CRUD es un **functional process independiente** con su propio triggering event.

---

## Convención de Descomposición (para repetibilidad)

> **"Gestionar X" = por defecto 5 FPs (baseline v1.1)**: Crear, Listar, Recuperar-para-editar (Detail),
> Guardar (Update), Eliminar = **15 CFP**.
>
> El paso "Recuperar-para-editar" (CRUD-Detail) ya cubre "ver el registro". Agregar un "Ver detalle"
> de SOLO LECTURA aparte solo si la FUR lo menciona explícitamente. Agregar Exportar, Importar,
> Aprobación, etc. si la FUR los menciona.
>
> Esta convención provee un **baseline determinístico** para cuando la FUR solo dice "gestionar" sin
> más detalle. Si la FUR evidencia operaciones adicionales, incluirlas como FPs extra con justificación trazable.

---

## Patrón de Referencia CRUD

### Create (Crear)

```
Trigger: Usuario envía formulario de creación
FU: Usuario → software

Functional Process:
  E  [Objeto]         ← Usuario envía los datos del nuevo objeto
  W  [Objeto]         ← Se persiste el nuevo registro
  X  [Confirmación]   ← Se muestra confirmación al usuario

CFP base: E + W + X = 3 CFP
```

**Regla determinística para Read en Create**:
- Incluir R(Objeto) SOLO si la FUR menciona **explícitamente** validación de unicidad, verificación de duplicados, o verificación de existencia previa
- Si la FUR NO lo menciona → NO incluir el Read (no asumir validación)
- Si se incluye: E + R + W + X = 4 CFP

**Variantes**:
| Variante | DMs adicionales | Ejemplo |
|----------|----------------|---------|
| Con datos relacionados | +R por cada data group consultado | Crear pedido: R(Cliente) + R(Producto) |
| Con generación de ID/código | No agrega DM (es procesamiento interno) | Generar número de factura |
| Con notificación | +X(Notificación) por cada destino | Enviar email de bienvenida al crear usuario |
| Con archivos adjuntos | +E(Archivo) si es data group distinto | Subir foto de perfil al crear usuario |

### Read / Consultar (Listar y Ver Detalle)

**Listar (búsqueda/listado)**:
```
Trigger: Usuario abre la pantalla de lista o aplica filtro
FU: Usuario → software

Functional Process:
  E  [Filtro/Criterio]  ← Usuario envía criterios de búsqueda (incluso si es "ver todos")
  R  [Objeto]           ← Se recuperan los registros que cumplen el criterio
  X  [Objeto]           ← Se muestra la lista al usuario

Típico: E + R + X = 3 CFP
```

**Ver detalle**:
```
Trigger: Usuario selecciona un registro de la lista
FU: Usuario → software

Functional Process:
  E  [Identificador]   ← Usuario selecciona/identifica el registro (ID, clic en fila)
  R  [Objeto]          ← Se recuperan los datos completos del registro
  X  [Objeto]          ← Se muestra el detalle al usuario

Típico: E + R + X = 3 CFP
```

**Variantes**:
| Variante | DMs adicionales | Ejemplo |
|----------|----------------|---------|
| Con datos relacionados | +R + X por cada data group adicional | Detalle de pedido: R(Cliente) + X(Cliente) |
| Con paginación | No agrega DMs (es mecanismo de UI, no funcionalidad distinta) | Lista paginada |
| Con exportación a CSV | Es un FP separado si tiene trigger propio | Botón "Exportar" |

### Update (Actualizar) — edición de DOS pasos por defecto (v1.1)

Por la regla de *triggering event* de ISO 19761, "abrir un registro para editar" y "guardar los
cambios" son **dos eventos** → **dos functional processes**:

```
FP-A · Recuperar para edición  (patrón CRUD-Detail)
  Trigger: Usuario solicita editar el registro
  E [Identificador] → R [Objeto] → X [Objeto]            = 3 CFP

FP-B · Guardar cambios  (patrón CRUD-Update)
  Trigger: Usuario envía el formulario con los cambios
  E [Objeto] → W [Objeto] → X [Confirmación]             = 3 CFP

Edición de dos pasos = FP-A + FP-B = 6 CFP
```

**Reglas determinísticas (v1.1):**
- **Default = dos pasos (6 CFP).** Modelar como **un solo** CRUD-Update (E+W+X=3) SOLO si la HU
  indica explícitamente **edición inline/inmediata** (toggle, edición en celda, autoguardado).
- **El paso "Guardar" NO lee storage por defecto**: escribe los datos que llegan por su propio Entry
  (blind write). La R **no se añade "porque el Detail ya leyó"** (COSMIC no deduplica entre FPs
  distintos), sino solo si el FP de guardar lee storage por la FUR: concurrencia/optimistic locking,
  actualización parcial, o validación contra el registro → flag `validation_read` ⇒ Guardar = 4 CFP.
- Data groups relacionados leídos/mostrados al guardar → `extra_reads`/`extra_exits` con evidencia.

### Delete (Eliminar)

```
Trigger: Usuario confirma eliminación
FU: Usuario → software

Functional Process (baseline v1.1):
  E  [Identificador]   ← Usuario indica qué registro eliminar
  W  [Objeto]          ← Se elimina (lógica o físicamente) el registro
  X  [Confirmación]    ← Se muestra confirmación de eliminación

Baseline: E + W + X = 3 CFP
```

**Reglas determinísticas (v1.1):**
- **El borrado NO lee storage por defecto** (borrado por identificador). Un diálogo genérico
  "¿está seguro?" es control de UI → **no cuenta**.
- Añadir `validation_read` ⇒ +R(Objeto) = 4 CFP SOLO si la FUR evidencia: validación previa,
  cascada, o que se muestra el registro antes de borrar.

**Variantes**:
| Variante | DMs adicionales | Ejemplo |
|----------|----------------|---------|
| Eliminación en cascada | +R + W por cada data group dependiente (SOLO si la FUR lo menciona) | Eliminar pedido + líneas de pedido |
| Soft delete (cambio de estado) | Sin cambio — sigue siendo W(Objeto) | Marcar como "inactivo" |

---

## Tabla Resumen CRUD

| Operación | CFP base | DMs | Notas |
|-----------|----------|-----|-------|
| Create | **3** | E + W + X | +1 si FUR pide validación de unicidad; +R/+X por data groups relacionados |
| List | **3** | E + R + X | Base sin relaciones; +R +X por cada data group relacionado mostrado |
| Update (guardar) | **3** | E + W + X | +R (=4) SOLO con flag `validation_read` (concurrencia/validación/parcial) |
| Delete | **3** | E + W + X | +R (=4) SOLO con flag `validation_read` (validación/cascada/mostrar registro) |
| **Editar (dos pasos)** | **6** | Detail(3) + Update(3) | Recuperar-para-editar + Guardar. 1 FP solo si edición inline |
| **"Gestionar" baseline (5 FPs)** | **15** | C3 + L3 + Detail3 + Update3 + D3 | Baseline cuando la FUR solo dice "gestionar" |
| **+ Ver detalle solo lectura** | **+3** | E + R + X | Solo si la FUR menciona una vista de detalle aparte del editar |

---

## Regla de Extensión sobre el Baseline

Los CFP base asumen 1 entidad sin relaciones. Cuando la FUR proporciona evidencia de complejidad adicional, **extender** el baseline sumando los DMs correspondientes:

| Evidencia en la FUR | Extensión | Ejemplo |
|---------------------|-----------|--------|
| Data groups relacionados mostrados en lista o detalle | +R(Relacionada) +X(Relacionada) por cada entidad extra | Crear pedido con R(Cliente) + R(Producto) → Create = 5 CFP |
| Validación de unicidad en creación | +R(Objeto) en Create | Create = 4 CFP |
| Notificación explícita al crear/actualizar/eliminar | +X(Notificación) por destino | Create con email = 4 CFP |
| Eliminación en cascada mencionada | +R(Dependiente) +W(Dependiente) por entidad | Delete con líneas = 6 CFP |
| Catálogos/dropdowns mencionados explícitamente | +R(Catálogo) por cada catálogo referenciado en la FUR | Update con R(País) + R(Ciudad) = 6 CFP |

**Regla**: Cada extensión DEBE tener justificación trazable a la FUR. No agregar DMs "por buenas prácticas". Si la FUR no lo menciona, usar el baseline.

**Regla anti-doble-conteo (v1.1)**: El **refresco de la lista** tras un Create/Update/Delete **NO**
agrega R+X — esa lectura/exhibición ya está contada en el FP "Listar". Tampoco usar `extra_reads`/
`extra_exits` para funcionalidad ya contada por otro FP. (Es la causa típica del sobreconteo.)

---

## Errores Comunes en Medición CRUD

| Error | Corrección |
|-------|------------|
| Contar todo CRUD como 1 solo FP | Son 5-6 FPs independientes (cada uno con su trigger) |
| Forzar R en Update/Delete sin evidencia | v1.1: guardar/borrar NO leen por defecto; añadir R solo con `validation_read` evidenciado |
| Contar el refresco de la lista tras C/U/D | NO agrega R+X — es el FP "Listar" ya contado |
| Omitir el Exit de confirmación/error | Toda acción del usuario produce al menos un feedback visible |
| Agregar FP para "buscar" y otro para "listar" | Si el trigger es el mismo (usuario aplica filtro) → es 1 FP |
| Contar validaciones como FPs separados | Validaciones son parte del FP principal, no FPs independientes |
| Contar la carga del formulario vacío como FP | Un formulario vacío para "Crear" no es un FP separado (es la UI, no funcionalidad) |

---

## Patrón: CRUD de un Módulo Completo

Para una HU tipo "Gestionar [Entidad]" (típica en propuestas comerciales):

1. Normalizar a **por defecto 5 FPs** (Create, List, Detail-para-editar, Update-guardar, Delete) — Regla N8 v1.1
2. Agregar FPs adicionales (Ver-detalle solo lectura, Export, Aprobación, etc.) si la FUR los menciona
3. Medir cada FP por separado, aplicando extensiones según Regla de Extensión
4. Sumar CFPs

**CFP base para "gestionar" de 1 entidad sin relaciones: 15 CFP (5 FPs)** — C3 + L3 + Detail3 + Update3 + D3
**CFP para "gestionar" con data groups relacionados: aplicar Regla de Extensión** — +R +X por cada entidad relacionada mostrada en los FPs que la usan (típicamente List + Detail)

---

# 📄 FUENTE: cosmic/skills/cosmic-measure/references/canonical-patterns.md

# Patrones Canónicos de Medición COSMIC

> Referencia para el Paso 2-4 de `cosmic-measure`. Cargar cuando la HU NO es un CRUD puro.
> Para CRUD, usar `crud-measurement-guide.md`.
> Estos patrones definen conteos **determinísticos** para escenarios frecuentes.

## Principio

Cada patrón define exactamente cuántos FPs y qué DMs se generan. Usar como **referencia canónica** para maximizar repetibilidad. Si la HU se desvía del patrón, documentar la desviación.

## Patrón 1: Búsqueda / Listado con Filtros

```
FP: Buscar/Listar [Entidad]
  E [Filtro/Criterio] → R [Entidad] → X [Entidad]    CFP = 3
```

| Variante | Ajuste | CFP |
|----------|--------|-----|
| Lista sin filtros (ver todos) | Sin cambio — E es trigger mínimo | 3 |
| Con datos de entidad relacionada | +R(Rel) +X(Rel) por entidad extra | 3 + 2n |
| Con contadores/totales | No agrega DM — derivaciones del mismo data group | 3 |
| Paginación / Ordenamiento | No agrega DMs — mecanismo de UI | 3 |

## Patrón 2: Ver Detalle

```
FP: Ver detalle de [Entidad]
  E [Identificador] → R [Entidad] → X [Entidad]    CFP = 3
```

- Con datos de entidad relacionada: +R(Rel) +X(Rel) por entidad extra → 3 + 2n
- Con historial/logs funcionales (data group distinto): +R(Historial) +X(Historial) → 5

## Patrón 3: Reporte / Dashboard

```
FP: Generar reporte de [Tema]
  E [Parámetros] → R [Entidad₁] → R [Entidad₂]... → X [Reporte]
  CFP = 3 + (n-1) donde n = data groups fuente distintos
```

- Cada tabla/fuente funcionalmente distinta = 1 Read. Reporte completo = 1 Exit (data group consolidado)
- NO contar 1 Exit por sección — el reporte es 1 unidad funcional
- Dashboard: carga automática al abrir → 1 FP. Widgets con trigger propio → FPs separados
- Widgets con mismos parámetros y carga simultánea → 1 FP

## Patrón 4: Importación de Datos

```
FP: Importar [Entidades] desde [Fuente]
  E [Archivo/Datos] → R [Entidad](solo si FUR menciona validación) → W [Entidad] → X [Resultado]
  CFP mínimo = 3 (E+W+X) | Con validación = 4 (E+R+W+X)
```

## Patrón 5: Exportación de Datos

```
FP: Exportar [Entidades] a [Formato]
  E [Parámetros] → R [Entidad] → X [Archivo]    CFP = 3
```

La exportación es FP separado de la lista/búsqueda (trigger distinto: botón "Exportar").

## Patrón 6: Login / Autenticación

```
FP: Autenticar usuario
  E [Credenciales] → R [Usuario] → X [Resultado]    CFP = 3
```

Si incluye roles/permisos adicionales (mencionados en FUR) → +R(Rol/Permiso).

## Patrón 7: Aprobación / Cambio de Estado en Workflow

```
FP: Aprobar/Rechazar [Entidad]
  E [Decisión] → R [Entidad] → W [Entidad] → X [Confirmación]    CFP = 4
```

- Con notificación al solicitante (FUR explícita): +X(Notificación) → CFP = 5
- Con notificación automática (no en FUR): No agregar → CFP = 4

## Patrón 8: Notificación / Envío de Mensaje

Las notificaciones NO son FPs independientes a menos que tengan su propio triggering event.

| Escenario | Tratamiento |
|-----------|-------------|
| "Al crear pedido, enviar email" | Exit(Notif) DENTRO del FP de crear, NO FP separado |
| "Enviar recordatorio automático" | FP separado — trigger = scheduler |
| "Admin envía mensaje manual" | FP separado — trigger = admin |

Notificación autónoma: E [Trigger temporal] → R [Entidad] → X [Notificación] = CFP 3

## Patrón 9: Carga de Catálogos / Datos de Referencia

La carga de catálogos para un formulario NO es FP separado. Los Reads se incluyen en el FP que los usa.
- Dropdown de "País" en crear cliente → +R(País) en el FP de Crear Cliente
- Pantalla de "Administrar catálogo de países" → CRUD independiente

## Patrón 10: Subida / Descarga de Archivos

**Subida como parte de otra operación**: Si archivo es data group distinto del registro → +E(Archivo) +W(Archivo). Si es atributo del registro (foto de perfil) → no agrega DMs.

**Descarga independiente**: E [Identificador] → R [Archivo] → X [Archivo] = CFP 3

## Tabla Resumen

| Patrón | CFP típico | Cuándo usar |
|--------|-----------|-------------|
| Búsqueda/Listado | 3 | listar, buscar, consultar lista |
| Ver Detalle | 3 | ver detalle, ver información de |
| Reporte/Dashboard | 3-5 | reporte, dashboard, estadísticas |
| Importación | 3-4 | importar, cargar archivo, subir datos |
| Exportación | 3 | exportar, descargar CSV/Excel/PDF |
| Login | 3 | autenticar, login, iniciar sesión |
| Aprobación/Estado | 4 | aprobar, rechazar, cambiar estado |
| Notificación autónoma | 3 | notificación con trigger propio |
| Editar (dos pasos) | 6 | editar/modificar → Detail(3) + Update(3) |
| "Gestionar" baseline | 15 (5 FPs) | gestionar, administrar → `crud-measurement-guide.md` |

## Convenciones de UI NO contables (v1.1)

No mueven un data group funcional → **no son FP ni data movement**:
- Diálogo de confirmación genérico "¿está seguro?" (sí/no, sin datos de la entidad). Solo cuenta si
  presenta datos funcionales de la entidad (entonces es R+X dentro del FP correspondiente).
- **Refresco de la lista** tras Create/Update/Delete: NO agrega R+X — es el FP "Listar" ya contado.
- Paginación, ordenamiento, scroll, tooltips, mostrar/ocultar campos: mecanismos de UI.
- Agrupar éxito+error en **un** Exit `Confirmación` (ver iso-19761 Regla 6).

## Regla de Composición

Cada patrón con triggering event distinto = FP separado.

**Ejemplo**: "Gestionar productos y exportar a Excel"
→ "Gestionar" baseline: 5 FPs (C + L + Detail + Update + D) + Exportación: 1 FP = **6 FPs** (15 + 3 = 18 CFP)

---

# 📄 FUENTE: cosmic/skills/cosmic-measure/references/data-movement-taxonomy.md

# Taxonomía de Data Movements — Entry, Exit, Read, Write

> Referencia para el Paso 4 de `cosmic-measure`. Cargar cuando se identifican data movements.

---

## Entry (E) — Datos que entran al software

### Definición
Un **Entry** es un data movement que mueve un data group desde un functional user hacia el software bajo medición, cruzando el boundary.

### Cuándo contar un Entry
| Situación | Entry? | Data Group |
|-----------|--------|------------|
| Usuario llena y envía un formulario | ✅ Sí | El objeto que se está ingresando (ej: Pedido, Cliente) |
| Usuario hace clic en un botón de acción (ej: "Buscar") | ✅ Sí | El criterio de búsqueda (ej: Filtro de búsqueda) |
| Sistema externo envía un mensaje/request | ✅ Sí | El objeto del mensaje (ej: Notificación de pago) |
| Scheduler dispara un proceso | ✅ Sí | Señal de ejecución (data group mínimo) |
| Archivo CSV es leído del filesystem | ✅ Sí | Los datos del archivo (ej: Registro de importación) |
| Datos llegan por WebSocket | ✅ Sí | El objeto transmitido |

### Cuándo NO contar un Entry
| Situación | Por qué NO |
|-----------|------------|
| Datos se mueven internamente entre módulos | No cruzan el boundary |
| El software lee de su propia DB | Eso es un Read, no un Entry |
| El software recalcula un valor internamente | No es un data movement externo |
| Click en un menú sin envío de datos funcionales | Si no hay data group funcional, no es Entry (evaluar caso por caso) |

### Anti-patrones de LLMs
- ❌ **Inventar entries implícitos**: "Entry de configuración del sistema" cuando la FUR no menciona configuración
- ❌ **Contar un entry por cada campo**: Un formulario con 5 campos es 1 Entry del data group, no 5 Entries
- ❌ **Omitir el entry del trigger**: Todo functional process empieza con al menos 1 Entry
- ❌ **Confundir Entry con Read**: Si los datos vienen de un FU externo → Entry. Si vienen de persistent storage → Read

---

## Exit (X) — Datos que salen del software

### Definición
Un **Exit** es un data movement que mueve un data group desde el software hacia un functional user, cruzando el boundary.

### Cuándo contar un Exit
| Situación | Exit? | Data Group |
|-----------|-------|------------|
| Pantalla muestra datos al usuario | ✅ Sí | El objeto mostrado (ej: Detalle de Pedido) |
| Sistema envía email | ✅ Sí | Contenido del email (ej: Notificación) |
| API retorna un response | ✅ Sí | El objeto del response (ej: Lista de Productos) |
| Reporte se genera y muestra | ✅ Sí | Datos del reporte (ej: Reporte de Ventas) |
| Mensaje de error se muestra al usuario | ✅ Sí | Mensaje de error/validación |
| Mensaje de confirmación "Operación exitosa" | ✅ Sí | Confirmación |
| Archivo CSV se genera y descarga | ✅ Sí | Datos del archivo exportado |

### Cuándo NO contar un Exit
| Situación | Por qué NO |
|-----------|------------|
| Datos se mueven a persistent storage | Eso es un Write, no un Exit |
| Log técnico se escribe | No es FUR (a menos que sea funcionalidad de auditoría explícita) |
| Cache se actualiza | No es funcional |

### Anti-patrones de LLMs
- ❌ **Olvidar mensajes de confirmación/error**: Casi toda acción del usuario produce al menos 1 Exit (confirmación o error)
- ❌ **Fusionar múltiples exits**: Si una pantalla muestra datos de Cliente Y de Pedido → 2 Exits (uno por cada data group)
- ❌ **Contar exits duplicados**: Si el mismo data group se muestra en 2 secciones de la misma pantalla → 1 Exit (misma FUR, mismo FP)
- ❌ **Inventar exits de logging**: "Exit de log de auditoría" cuando la FUR no lo pide

---

## Read (R) — Datos recuperados de persistent storage

### Definición
Un **Read** es un data movement que recupera un data group de persistent storage para ser usado dentro del functional process.

### Cuándo contar un Read
| Situación | Read? | Data Group |
|-----------|-------|------------|
| Se consulta la DB para mostrar datos al usuario | ✅ Sí | El objeto consultado (ej: Cliente) |
| Se valida existencia de un registro antes de crear | ✅ Sí | El objeto verificado (ej: Email de Cliente) |
| Se recuperan datos para un cálculo | ✅ Sí | El objeto fuente (ej: Tarifa, Configuración) |
| Se busca un registro por criterio | ✅ Sí | El objeto buscado |
| Se carga una lista para un dropdown | ✅ Sí | El catálogo (ej: Lista de Países) |

### Cuándo NO contar un Read
| Situación | Por qué NO |
|-----------|------------|
| Datos llegan de un sistema externo | Eso es un Entry, no un Read |
| Datos se pasan entre funciones internas | No es un data movement (es procesamiento interno) |
| Se lee de cache no persistente | Cache temporal no es persistent storage |

### Anti-patrones de LLMs
- ❌ **Omitir reads implícitos**: Si la FUR dice "mostrar detalle del pedido", se necesita un Read(Pedido) antes del Exit(Pedido). Los LLMs frecuentemente omiten el Read y solo cuentan el Exit
- ❌ **Inventar reads innecesarios**: "Read de configuración del sistema" cuando la FUR no implica lectura de configuración
- ❌ **Duplicar reads**: Si el mismo data group se lee una vez y se usa en 2 lugares del mismo FP → 1 Read
- ❌ **Confundir Read con Entry**: Si los datos vienen del storage interno → Read. Si vienen de un FU externo → Entry

### Regla clave: Read implícito
> Si un functional process muestra datos (Exit) que no fueron provistos por el Entry, esos datos DEBEN haber venido de algún lado. Casi siempre es un Read de persistent storage. **Verificar siempre que todo Exit tenga su fuente de datos**: Entry (usuario los trajo) o Read (se recuperaron del storage).

---

## Write (W) — Datos enviados a persistent storage

### Definición
Un **Write** es un data movement que envía un data group al persistent storage para ser almacenado de forma persistente.

### Cuándo contar un Write
| Situación | Write? | Data Group |
|-----------|--------|------------|
| Se crea un nuevo registro | ✅ Sí | El objeto creado (ej: Pedido) |
| Se actualiza un registro existente | ✅ Sí | El objeto actualizado (ej: Estado del Pedido) |
| Se elimina un registro (lógica o físicamente) | ✅ Sí | El objeto eliminado (ej: Pedido cancelado) |
| Se guarda un archivo subido | ✅ Sí | El archivo (ej: Documento adjunto) |

### Cuándo NO contar un Write
| Situación | Por qué NO |
|-----------|------------|
| Se envían datos a un sistema externo | Eso es un Exit, no un Write |
| Se actualiza cache temporal | Cache no es persistent storage funcional |
| Se escribe un log técnico | No es FUR (a menos que sea auditoría explícita) |

### Anti-patrones de LLMs
- ❌ **Olvidar writes en operaciones de creación**: Si el usuario "crea un pedido", SIEMPRE hay al menos 1 Write(Pedido)
- ❌ **Inventar writes de auditoría**: "Write de log de auditoría" cuando no es una FUR explícita
- ❌ **Contar el mismo write múltiples veces**: Crear + validar + asignar ID es TODO parte de 1 Write del mismo data group
- ❌ **Confundir Write con Exit**: Si los datos van al storage interno → Write. Si van a un FU externo → Exit

---

## Tabla Resumen de Decisión

```
¿De dónde vienen los datos?        ¿A dónde van los datos?
───────────────────────────        ────────────────────────
FU externo → software:  ENTRY      Software → FU externo:  EXIT
Storage → software:     READ       Software → storage:     WRITE
```

## Checklist de Verificación por Functional Process

Para cada functional process, verificar:

- [ ] ¿Tiene ≥ 1 Entry? (trigger)
- [ ] ¿Tiene ≥ 1 Exit o ≥ 1 Write? (algo produce)
- [ ] ¿Tiene ≥ 2 data movements en total?
- [ ] ¿Cada Exit tiene su fuente de datos (Entry previo o Read)?
- [ ] ¿Cada Write tiene su fuente de datos (Entry previo o Read)?
- [ ] ¿No hay data movements duplicados (mismo tipo + mismo data group)?
- [ ] ¿Cada data movement tiene justificación trazable a la FUR?

---

# 📄 FUENTE: cosmic/skills/cosmic-measure/references/iso-19761-measurement-model.md

# Modelo de Medición COSMIC — ISO/IEC 19761 v5.0

> Referencia canónica para el Paso 1-4 de `cosmic-measure`. Cargar al inicio del procedimiento de medición.

---

## Principio Fundamental

COSMIC mide el **tamaño funcional** del software contando los **data movements** (movimientos de datos). Cada data movement mueve exactamente 1 data group y vale exactamente **1 CFP** (COSMIC Function Point).

```
Tamaño funcional (CFP) = Σ (Entries + Exits + Reads + Writes)
```

---

## Modelo Conceptual

```
                    BOUNDARY
                   ┌─────────────────────────────────┐
                   │                                   │
  Functional  ──E──→      Functional Process          │
  User            │   (desencadenado por un            │
  (humano o  ←─X──│    triggering event)               │
   sistema)       │                                    │
                   │         ↕ R          ↕ W           │
                   │    ┌──────────────────────┐       │
                   │    │  Persistent Storage   │       │
                   │    └──────────────────────┘       │
                   └─────────────────────────────────┘
```

---

## Definiciones Normativas

### Functional Process (Proceso Funcional)
Un **functional process** es un conjunto elemental de data movements. Propiedades:
- Es desencadenado por exactamente **1 triggering event**
- Ejecuta los data movements requeridos para satisfacer la FUR
- Es **completo** cuando ha ejecutado todos los data movements necesarios
- Tiene al menos **2 data movements** (mínimo: 1 Entry + 1 Exit ó 1 Entry + 1 Write)

### Data Movement (Movimiento de Datos)
Un **data movement** es el componente atómico de un functional process. Mueve exactamente **1 data group**. Hay 4 tipos:

| Tipo | Símbolo | Dirección | Descripción |
|------|---------|-----------|-------------|
| Entry | E | Boundary → adentro | Datos que entran al software desde un functional user |
| Exit | X | Boundary → afuera | Datos que salen del software hacia un functional user |
| Read | R | Storage → proceso | Datos que se recuperan de persistent storage |
| Write | W | Proceso → storage | Datos que se envían a persistent storage |

### Data Group (Grupo de Datos)
Un **data group** es un conjunto cohesivo de atributos de datos que describe un **objeto de interés** único y distinto. Propiedades:
- Es independiente de otros data groups
- Tiene un nombre que identifica el objeto de interés (ej: "Pedido", "Cliente", "Factura")
- No se define por su representación física (tabla, JSON, XML) sino por su significado funcional

### Triggering Event (Evento Desencadenante)
Un **triggering event** es un evento que inicia un functional process. Puede ser:
- Una acción del usuario (clic, envío de formulario)
- La llegada de un mensaje o señal de un sistema externo
- Un evento temporal (scheduler, timer)

---

## Reglas de Conteo

### Regla 1: Unicidad del Data Movement
> Dentro de un mismo functional process, un data movement de un tipo dado (E, X, R, o W) para un data group dado se cuenta **una sola vez**, independientemente de cuántas veces ocurra.

**Ejemplo**: Si un proceso lee la tabla "Cliente" dos veces (una para validar y otra para mostrar), se cuenta **1 Read de Cliente**, no 2.

### Regla 2: Un Data Movement = Un Data Group
> Cada data movement mueve exactamente **un** data group. Si en un punto del proceso se mueven datos de 2 objetos de interés diferentes, son **2 data movements**.

**Ejemplo**: Si una pantalla muestra datos del Cliente y datos de su Pedido, son 2 Exits: X(Cliente) + X(Pedido).

### Regla 3: Mínimo de un Functional Process
> Todo functional process tiene al menos **2 data movements** y al menos **1 Entry o 1 Exit** (debe interactuar con al menos un functional user cruzando el boundary).

### Regla 4: Entry como Trigger
> Todo functional process comienza con al menos **1 Entry** (los datos del triggering event que cruzan el boundary). Incluso un trigger temporal mínimo es 1 Entry.

**Excepción documentada**: En algunos casos (ej: timer), el Entry puede tener un data group mínimo ("señal de ejecución").

### Regla 5: Write incluye Create, Update y Delete
> Un Write a persistent storage cubre las 3 operaciones: crear datos nuevos, actualizar datos existentes, o eliminar datos (borrado lógico o físico). Todas son **1 Write** del data group afectado.

### Regla 6: Error/Confirmación como Exit (convención determinística v1.1)
> Un mensaje de error o confirmación mostrado al usuario es un **Exit**.
> **Convención fija**: éxito y error se agrupan en **un solo Exit** del data group `Confirmación` por
> functional process — NO se cuentan como dos Exits. Solo se cuentan Exits separados si la FUR exige
> **contenido funcional distinto** (p. ej. un Exit de "Confirmación" + un Exit de "Lista de errores de
> validación" que es otro data group).
> Un diálogo genérico "¿está seguro?" (sí/no, sin datos de la entidad) es **control de UI** y **no** se cuenta.

### Regla 8: Edición = dos triggering events (v1.1)
> "Abrir un registro para editar" (recuperar-y-mostrar) y "guardar los cambios" son **dos triggering
> events** → **dos functional processes**: un CRUD-Detail (E+R+X) + un CRUD-Update (E+W+X). El FP de
> guardar **no lee storage por defecto** (escribe lo que llega por su Entry). Solo se modela como **un**
> FP si la edición es **inline/inmediata** (un solo evento). Recordatorio: COSMIC mide cada FP de forma
> independiente y **no deduplica data movements entre FPs distintos**.

### Regla 7: No Contar lo No Funcional
> No se cuentan data movements para:
> - Logging técnico (a menos que sea una FUR explícita del usuario)
> - Auditoría técnica automática (a menos que sea FUR)
> - Cache (optimización, no funcionalidad)
> - Validaciones de formato (no mueven data groups funcionales)

---

## Proceso de Medición (Resumen)

```
1. Recibir Measurement Strategy (scope, boundary, layer, functional users)
2. Recibir Historia de Usuario (FUR)
3. Normalizar → FUR normalizadas con triggering events identificados
4. Por cada FUR normalizada → identificar el functional process
5. Por cada functional process:
   a. Identificar data groups involucrados
   b. Identificar cada data movement (E/X/R/W) con su data group
   c. Justificar cada DM con referencia a la FUR
6. Sumar: CFP = Σ(E + X + R + W)
7. Verificar reglas de conteo
8. Asignar confidence level
```

---

## Ejemplo de Medición Completa

**FUR**: "Como usuario quiero registrar un nuevo cliente con nombre, email y teléfono, validando que no
exista ya un cliente con ese email, y recibir una confirmación con el número de cliente asignado."

**Measurement Strategy** (dada):
- Scope: Sistema de gestión de clientes (CRM)
- Boundary: Aplicación web CRM
- Functional Users: Usuario (humano), Persistent storage (DB)

**Functional Process**: FP-01 — Registrar nuevo cliente
- Triggering event: Usuario envía formulario de registro
- Functional user: Usuario (humano)

**Data Movements**:
| # | Tipo | Data Group | Justificación |
|---|------|------------|---------------|
| 1 | E | Cliente | El usuario envía datos del cliente (nombre, email, teléfono) a través del formulario |
| 2 | R | Cliente | La FUR menciona EXPLÍCITAMENTE "validando que no exista ya" — sin esa frase, este Read NO se agrega (Create no lleva R por defecto; ver `flags.uniqueness_validation` en `SKILL.md` y `crud-measurement-guide.md`) |
| 3 | W | Cliente | Se persiste el nuevo registro de cliente con número asignado |
| 4 | X | Confirmación | Se muestra al usuario la confirmación con el número de cliente asignado |

**CFP**: E=1 + X=1 + R=1 + W=1 = **4 CFP**

**Nota (Fase 1 del plan de repetibilidad, 2026-08-09):** este Read es CONDICIONAL a que la FUR declare
explícitamente la validación de unicidad — no es un movimiento que "Create siempre lleva". Ver Error 13/
`common-pitfalls.md` y `crud-measurement-guide.md` para el caso sin esa frase (3 CFP, sin R).

**Verificación**:
- ✅ ≥ 2 data movements (4)
- ✅ ≥ 1 Entry (1) y ≥ 1 Exit (1)
- ✅ No hay duplicados
- ✅ Cada DM mueve 1 data group
- ✅ Cada justificación trazable a la FUR

---

# 📄 FUENTE: cosmic/skills/cosmic-measure/references/common-pitfalls.md

# Errores Comunes de LLMs en Medición COSMIC

## Excluir un criterio porque otra HU tiene la pantalla

Que otra HU sea dueña de una vista o tabla no demuestra que el movimiento de la HU actual ya fue medido.
Para `has_movement=false`, usar una `coverage_resolution` estructurada. Si se invoca continuidad, solo son
válidas estas pruebas:

- `current_movement`: criterio, tipo y grupo de datos reales del mismo FP actual.
- `prior_measurement`: referencia cuyo artefacto, hash, `story_id`, `fp_id` y movimiento son verificables.

Sin esa evidencia, medir el alcance completo de la HU actual.

> Referencia para el Paso 5 (Autoverificación) de `cosmic-measure`. Cargar durante la self-review.

## Fuentes

- Valdés-Souto & Torres-Robledo (2025): ChatGPT 4o no produce resultados precisos ni reproducibles en COSMIC
- Hartenstein, Johnson & Schmietendorf (2024): Diferencias significativas entre modelo entrenado y sin entrenar

## Error 1: Fusión de Functional Processes

El LLM agrupa múltiples FPs (con triggering events distintos) en uno solo. **Señal**: FP con >8 DMs es sospechoso de ser 2+ FPs fusionados.

❌ FP-01 "Gestión de usuarios" con E=4, X=4, R=4, W=3 = 15 CFP (un FP fusionado)
✅ 5 FPs separados (v1.1): Crear(3) + Listar(3) + Detail-editar(3) + Guardar(3) + Eliminar(3) = 15 CFP

> Verificación: "¿Este FP tiene más de 1 triggering event?" Si sí → dividir.

## Error 2: Omisión de Reads Implícitos

El LLM identifica un Exit pero omite el Read que lo alimenta. Si datos se muestran y no vinieron del Entry, DEBEN haber sido leídos del persistent storage.

❌ E(Filtro) + X(Lista Clientes) = 2 CFP
✅ E(Filtro) + R(Cliente) + X(Cliente) = 3 CFP

> Verificación: "¿De dónde vienen los datos de este Exit?" Si no del Entry → falta Read.

## Error 3: Invención de Data Movements

El LLM agrega DMs sin base en la FUR. **Señal**: justificación con "se asume", "por buenas prácticas", "típicamente".

❌ W(Log Auditoría) — "se asume que registra auditoría" | X(Notificación) — "típicamente se notifica"
✅ Omitir ambos — la FUR no los menciona.

> Verificación: "¿La FUR menciona explícitamente esta funcionalidad?" Si no → eliminar.

## Error 4: Confusión Entry vs Read

```
¿Datos cruzan boundary desde FU externo?     → Entry
¿Datos se recuperan del storage interno?      → Read
```

❌ E(Perfil de Usuario) — el perfil no viene del usuario, está en la DB
✅ E(Identificador de sesión) + R(Usuario) + X(Usuario)

## Error 5: Confusión Write vs Exit

```
¿Datos van al persistent storage interno?    → Write
¿Datos cruzan boundary hacia un FU?           → Exit
```

"Crear pedido y enviar confirmación": W(Pedido) guardar en DB + X(Confirmación email) enviar al servicio.

## Error 6: Conteo por Campo en Lugar de por Data Group

❌ E(nombre) + E(email) + E(teléfono) + E(dirección) = 4 Entries
✅ E(Cliente) = 1 Entry — todos son atributos del mismo data group

> Verificación: "¿Son data groups distintos o atributos del mismo objeto de interés?"

## Error 7: No Contar Confirmaciones y Mensajes de Error

Casi toda acción del usuario produce feedback visible (confirmación, error). Eso es un Exit.

## Error 8: Inconsistencia entre Ejecuciones

| Causa raíz | Mitigación |
|------------|------------|
| Diferentes nombres para mismo data group | Regla N9 de naming canónico |
| Diferentes granularidades de normalización | Regla N7+N8: tabla de verbos determinística |
| Reads implícitos a veces incluidos/omitidos | Reglas determinísticas en CRUD guide |
| HUs clasificadas 0 CFP inconsistentemente | `zero-cfp-classification.md`: árbol determinístico |
| "Gestionar" descompuesto en distinto # de FPs | Regla N8 v1.1: 5 FPs baseline (C+L+Detail+Update+D), más con justificación FUR |
| Confirmación/error a veces contado/omitido | Convención: 1 solo X(Confirmación) por FP con Write (éxito+error agrupados) |
| Edición a veces 1 FP, a veces 2 | Default v1.1: dos pasos (Detail+Update); 1 FP solo si inline explícito |
| R en Update/Delete a veces incluido/omitido | v1.1: NO por defecto; solo con flag `validation_read` evidenciado |

**Protocolo de mitigación (en orden)**:
1. Clasificar → `zero-cfp-classification.md`
2. Normalizar con tabla de verbos → Regla N7
3. Aplicar patrón canónico → `crud-measurement-guide.md` o `canonical-patterns.md`
4. Naming estándar → Regla N9
5. Autoverificación → Paso 5 obligatorio

## Error 9: Clasificación Inconsistente de 0 CFP

**Señal**: >27% HUs clasificadas como 0 CFP → revisar clasificación. Impacto: ±31% en variabilidad total.

Causas: HUs técnicas/infraestructura, refactors de código, bug fixes, cambios UI cosméticos, o HUs de modificación medidas como funcionalidad completa.

> SIEMPRE aplicar árbol de decisión de `zero-cfp-classification.md` ANTES de normalizar.

## Error 10: Normalización No Determinística

**Señal**: Varianza en "Total FPs" > 15% entre mediciones del mismo proyecto.

Causas: No usar tabla de verbos canónicos, dividir artificialmente FPs ("Validar" separado de "Crear"), fusionar FPs que deberían ser separados.

> SIEMPRE aplicar Tabla de Verbos Canónicos (N7) y Regla N8 ("Gestionar" = 5 FPs baseline v1.1).

## Error 11: Sobreconteo por Refresco / Doble Conteo entre FPs (v1.1)

El LLM agrega R+X "para refrescar la lista" tras un Create/Update/Delete. Eso ya está contado por el
FP "Listar". **Señal**: la suma sube sin un triggering event nuevo; `extra_reads`/`extra_exits` que
repiten funcionalidad de otro FP.

❌ Create(3) + "y se actualiza la lista" → +R(Cliente)+X(Cliente) = 5
✅ Create(3). El refresco es el FP Listar, ya contado aparte.

> Verificación: "¿Este R/X corresponde a un triggering event nuevo, o es funcionalidad ya contada por otro FP?"

## Error 12: Subconteo de la Edición (medirla como 1 FP) (v1.1)

El LLM modela "editar" como un solo FP (E+R+W+X=4) cuando hay **dos** triggering events
(recuperar-para-editar y guardar). **Señal**: HU con edición típica de formulario contada como 4 CFP.

❌ Editar cliente = 1 FP (E+R+W+X) = 4
✅ Editar cliente = Detail(E+R+X=3) + Update-guardar(E+W+X=3) = 6 — salvo edición inline explícita.

> Verificación: "¿El usuario primero abre/recupera el registro y luego guarda? → dos FPs."

## Error 13: Contar R[Config/Parámetro] incidental como Read independiente

El medidor agrega un Read para leer una tabla de configuración o parámetro que el CA menciona
incidentalmente como soporte de otro movimiento (caso típico: leer los destinatarios de email para
enviar una notificación, leer un umbral para un cálculo).

❌ CA-12 dice "enviar a destinatarios en `EMAIL_NOTIFICACION_X`" →
   se agrega `R[Parámetro]` en cada FP que notifica: +2 CFP sin propósito funcional propio.

✅ La lectura del parámetro está al servicio del `X[Notificación]` — se absorbe en él.
   El CA no describe la recuperación de esa entidad como propósito funcional del proceso.

> Verificación MECÁNICA (Regla N10, paso 1): ¿el CA dedica una rama de error, de validación de negocio,
> o de verificación de existencia, explícita y propia, a este dato (ej. "si no existe el parámetro,
> lanza error", "se evalúa si X para decidir Y", "si tiene un registro... se debe almacenar")? Si sí →
> SÍ cuenta como Read (tiene resultado funcional propio: la rama de error, de negocio, o el gate de
> existencia). Si no → se absorbe. Solo si esto es ambiguo, recurrir al test cualitativo: ¿el CA
> presenta la entidad como objeto funcional del proceso o como dato de soporte de otro movimiento?

## Error 14: Contar atributos de JOIN de entidades relacionadas como Reads independientes (v1.1)

En un patrón `Report`/`Export`, el medidor agrega un `R[EntidadRelacionada]` por cada tabla que la
consulta SQL toca vía JOIN para enriquecer la fila, en vez de absorber el atributo en la entidad primaria.
**Divergencia empírica real** (validación interna del método, HU real de exportación de un registro
tabular): dos normalizaciones independientes agregaron `R[Empleado]`/`R[Cliente]` por el JOIN a
`usuario`/`cliente` para obtener nombre y cédula del beneficiario — inflando el CFP de 4 a 5 y 6 respectivamente.

❌ "el nombre y cédula del empleado se obtienen con un JOIN a la tabla usuario" →
   se agrega `R[Empleado]` además de `R[Auxilio]`: +1 a +2 CFP sin objeto de interés propio en la FUR.

✅ Nombre/cédula son **columnas de la fila de `Auxilio`** exportada, no un objeto que el usuario filtra
   o selecciona independientemente en este proceso → se absorben en `R[Auxilio]`.

> Verificación (Regla N12): ¿La FUR permite filtrar/seleccionar/actuar sobre la entidad relacionada de
> forma independiente en este mismo FP? Si no, y el atributo solo aparece como columna de la entidad
> primaria → absorbido. No contar un Read por cada tabla que la consulta SQL toca — COSMIC cuenta
> objetos de interés funcionales, no tablas físicas del JOIN.

## Error 15: Omitir el Entry del disparador (trigger) cuando no trae el payload consigo

El medidor cuenta el Entry del payload que el proceso obtiene (p. ej., datos de una API externa vía
`Import`) pero omite un Entry propio para el disparador mismo (scheduler/cron, o un clic de "ejecutar/
sincronizar" sin datos propios), cuando ambos son movimientos distintos.

**Divergencia empírica real** (validación interna del método, caso de sincronización con un sistema
externo): 5 normalizaciones independientes (2 FPs: uno por scheduler,
otro por clic de usuario) dieron consistentemente 15 CFP; la medición oficial sellada da 17 — la diferencia
es exactamente 1 Entry de disparador por FP (`Señal de ejecución` / `Solicitud de sincronización`) que
ninguna de las 5 corridas declaró.

❌ FP disparado por scheduler que llama a una API externa para obtener datos → solo `E[Archivo]` (el
   payload de la API) = falta el Entry del disparador mismo.

✅ `E[Señal de ejecución]` (el disparador temporal) + `E[Archivo]` (el payload obtenido después de la API)
   — dos Entries distintos, ambos cuentan.

> Verificación (Regla N15): ¿el payload llega en la MISMA interacción que dispara el proceso (ej. usuario
> sube un archivo)? Un solo Entry. ¿El trigger es temporal/una acción explícita SIN el payload adjunto, y
> el proceso lo obtiene DESPUÉS por separado? → el trigger es un Entry propio, además del Entry del payload.

## Error 16: Omitir el Read/Write de una entidad secundaria por no reconocerla como objeto de interés

El medidor lee un CA que menciona una entidad secundaria (distinta de la `primary_entity`) como parte de
una decisión de negocio o de un registro a poblar (ej. "verificar si ya existe un registro en la
actividad X y poblar su campo Y"), pero no la reconoce como objeto de interés propio y omite tanto el
Read (verificación) como el Write (poblado) correspondientes — o cuenta uno sin el otro.

**Divergencia empírica real** (validación interna del método): una normalización ciega omitió el Read
de verificación de existencia de una entidad secundaria y su Write correspondiente de poblado de campos,
y además omitió el Read que decide entre dos ramas de cálculo alternativas — 3 movimientos completos,
frente a la medición de referencia que sí los capturaba. En un FP distinto de la misma historia, dos
normalizaciones independientes discreparon incluso en CUÁL entidad secundaria recibe el segundo Write
para el mismo criterio de aceptación.

❌ "si la entidad principal tiene un registro en la actividad X, este valor se debe almacenar y mostrar"
   → medido solo como parte del `W[EntidadPrincipal]`, sin `R[Actividad]` ni `W[Actividad]` propios.

✅ La verificación de existencia es un Read propio (Regla N10, paso 1 extendido) y el poblado del campo
   en esa actividad es un Write propio — ambos con la MISMA entidad (`Actividad`), no repartidos entre
   FPs de forma inconsistente.

> Verificación: ¿el CA nombra una entidad distinta de la `primary_entity` como destino de una
> verificación o una escritura? → cuenta como Read/Write propio de esa entidad (N10 extendido). Si la
> HU tiene más de un FP que toca esa misma entidad por el mismo motivo, revisar manualmente que sus
> movimientos sean consistentes entre FPs — **esto NO lo valida el motor** (se evaluó un chequeo
> automático y se descartó: produce falsos positivos sobre diferencias de negocio legítimas entre FPs
> y no detecta el caso real que lo motivó, una omisión consistente en TODOS los FPs de una misma
> corrida). La única forma fiable de detectar esto es comparando contra otra corrida independiente
> (riel de repetibilidad A/A').

## Checklist de Self-Review Adversarial

- [ ] ¿Se aplicó `zero-cfp-classification.md` antes de medir?
- [ ] ¿Se aplicó Tabla de Verbos Canónicos (N7) para normalización?
- [ ] ¿"Gestionar" usa baseline de 5 FPs (v1.1)? (más solo con justificación FUR)
- [ ] ¿La edición se modeló como dos pasos (Detail+Update), salvo inline explícito? (Error 12)
- [ ] ¿Se contó el refresco de lista tras C/U/D como R+X extra? → quitar (Error 11)
- [ ] ¿Hay R en Update/Delete sin flag `validation_read` evidenciado? → quitar
- [ ] ¿Hay FPs con >8 DMs? → Probablemente fusionados
- [ ] ¿Hay Exits sin Read previo ni Entry del mismo data group? → Falta Read
- [ ] ¿Hay DMs con justificación "se asume" o "típicamente"? → Inventados
- [ ] ¿Hay múltiples Entries del mismo tipo en un FP? → Mismo data group
- [ ] ¿Diálogo genérico "¿está seguro?" contado como FP/DM? → no cuenta
- [ ] ¿Éxito y error agrupados en un solo Exit Confirmación? (Regla 6)
- [ ] ¿Se confundió Entry↔Read o Write↔Exit?
- [ ] ¿Nombres de data groups usan naming canónico (N9)?
- [ ] ¿Hay una entidad secundaria (distinta de `primary_entity`) mencionada en un CA como verificación de existencia o destino de escritura, sin su Read/Write propio? → Error 16 / N10 extendido
- [ ] ¿Otro FP de la misma HU toca la misma entidad secundaria por el mismo motivo? → sus movimientos deben ser consistentes entre FPs
- [ ] ¿CFP por patrón coinciden con baselines v1.1? C=3, L=3, Detail=3, Update=3, D=3 (R solo con `validation_read`)
- [ ] ¿Hay R de configuración incidental (tabla `parámetro`, email destinatario, umbral de config)? → Error 13: absorber
- [ ] ¿Hay R de una entidad relacionada solo por JOIN de enriquecimiento (nombre/cédula/etc. como columna de otra entidad)? → Error 14: absorber en la entidad primaria
- [ ] ¿Algún FP usa `functional_user_id: "FU-PS"`? → incorrecto, FU-PS es storage no triggering actor (N11)
- [ ] ¿La HU declara "Como sistema/proceso automático" pero se usó el FU humano del paso que dispara el proceso padre? → usar el FU Sistema/Scheduler (N11)
- [ ] ¿El FP lo dispara un scheduler o una acción "ejecutar/sincronizar" sin payload propio, y el proceso obtiene los datos DESPUÉS por separado (API externa, otro sistema)? → falta el Entry del disparador (`Señal de ejecución`/`Solicitud de X`), aparte del Entry del payload (Error 15/N15)

---

# 📄 FUENTE: cosmic/skills/cosmic-measure/references/decision-tables.md

# Tablas de decisión — reglas COSMIC con mecanismo de cierre ya mecánico

Fase 1, acción 3 del plan de repetibilidad (2026-08-09): las reglas de `fur-normalization-rules.md` y
`zero-cfp-classification.md` que YA tienen un test mecánico (no un juicio cualitativo libre) se formalizan
aquí en forma ID / precondición / resultado. **Para toda regla con fila, esta tabla es la fuente normativa
y tiene precedencia ante cualquier redacción incompatible en la prosa.** La prosa conserva ejemplos,
contraejemplos y evidencia; no constituye una segunda versión de la regla.

> **Lo que NO está aquí, y por qué:** algunas reglas piden al normalizador un juicio que ningún test
> mecánico cierra hoy porque depende de contexto que el input no garantiza tener. Esas quedan explícitas
> como fuera de alcance al final de este documento — su cierre real es arquitectónico (Fase 3,
> `story-measurement-facts` con contexto citado), no de prosa. **Distinción importante (Punto 1 de la
> auditoría de repetibilidad, 2026-08-10):** que la BÚSQUEDA de una medición previa dependa de contexto no
> garantizado (¿existe y se puede citar un path real?) no significa que la DECISIÓN dado el resultado de
> esa búsqueda también dependa de contexto — esa parte SÍ es mecánica y antes vivía solo en prosa dispersa
> entre `SKILL.md` y `fur-normalization-rules.md` (con una fila de N-ALCANCE que, leída sola, sugería lo
> contrario de la regla real). Ver fila N-DELTA abajo.

## Tabla de decisión

| ID | Regla | Precondición (test mecánico, aplicar en orden) | Resultado |
|---|---|---|---|
| N7/N8 | Verbos canónicos → # de FPs | Verbo de la HU coincide con la tabla de verbos canónicos (`fur-normalization-rules.md` §N7). "Gestionar"/"administrar" sin desglose explícito | Usar el # de FPs de la tabla (baseline 5 FPs para "gestionar"/"administrar", N8 v1.1) |
| N9 | Naming de data groups | — | Sustantivo exacto de la HU en singular; nombres estándar para `Confirmación`/`Filtro`/`Identificador` |
| N10.1 | Read de config: rama de error/negocio/existencia propia | ¿El CA dedica una rama de error, validación de negocio o verificación de existencia **explícita y propia** a este dato? | SÍ → Read independiente (cuenta) |
| N10.2 | Read de config: sin rama propia | Resultado de N10.1 = NO | Absorbido en el movimiento al que sirve de soporte (no cuenta aparte) |
| N10.3 | Read de config: desambate mecánico (solo si N10.1 no da sí/no claro) | ¿Colección/lista (>1 registro) o ≥3 campos usados? | SÍ → Read independiente. NO (único registro, 1-2 campos) → Absorbido. Si ninguno es claro con el texto disponible → `confidence: LOW` + documentar el conteo asumido en `assumptions` |
| N12.1 | Atributo de JOIN: filtro/acción propia | ¿La FUR permite filtrar/seleccionar/actuar sobre la entidad relacionada de forma independiente en ESTE FP? | SÍ → Read independiente |
| N12.2 | Atributo de JOIN: solo columna enriquecida | Resultado de N12.1 = NO, y el atributo aparece como columna/campo de la fila de la entidad primaria | Absorbido en `R[entidad_primaria]` — NO agregar un Read por cada tabla que la consulta SQL toca vía JOIN |
| N13 | Precedencia patrón canónico vs. `Custom` | Probar en orden: (1) `Import` — recibe datos externos y los persiste; (2) `Export` — entrega en archivo/formato sin persistir; (3) `Report` — consulta y presenta sin persistir; (4) `Approval` — cambia estado en workflow; (5) `Notification` — dispara mensaje como resultado principal; (6) CRUD/`Login` si la forma calza | El PRIMER patrón cuya forma de movimientos (no el verbo/nombre) calce con la FUR gana. Solo si NINGUNO calza (paso 7) → `Custom`, documentando en `assumptions` cuáles se descartaron y por qué |
| N14 | No redeclarar `extra_*` = entidad principal ya cubierta por el patrón | El `data_group` del `extra_*` propuesto ¿es el mismo que `primary_entity`, y describe la MISMA recepción/escritura/validación que el patrón ya nombra (aunque con otro nombre literal, ej. `Archivo`)? | SÍ → no agregarlo, el patrón ya lo cuenta. NO (entidad genuinamente distinta, o mismo dato en un momento distinto del proceso) → agregarlo con `evidence` |
| N15 | Entry del disparador vs. Entry del payload | ¿El proceso tiene un disparador (scheduler/clic) SIN payload propio, y el payload se obtiene DESPUÉS en un movimiento distinto (ej. llamada a API)? | Ambos cuentan: `E[Señal de ejecución/Solicitud]` (disparador) + `E[Payload]` (dato obtenido) — uno no reemplaza al otro |
| N16 | No-duplicación de Read entre FPs — ÚNICA excepción | ¿El FP es una vista adicional de SOLO LECTURA sobre el MISMO `data_group` que el FP principal ya lee, sin transformación/filtro propio? | SÍ → no duplicar el Read (única excepción a "COSMIC no deduplica entre FPs"). Cualquier otro escenario (ej. "Guardar" tras "Detail", dos FPs `Custom` que leen la misma tabla por razones de negocio distintas) → SIGUE contando su propio Read, NO se extiende por analogía |
| N17 | Replay de proceso | ¿Un trigger independiente relanza/recalcula/reprocesa un FP completo? | Declarar `execution_semantics=replay`, su `replays_context_trigger_id` y heredar todos los movimientos `role=processing`; conservar solo la nueva `triggering_entry`, nunca la Entry del trigger original |
| N18 | Interacciones sobre una consulta | ¿El disparador (filtrar, ordenar, paginar, actualizar, reintentar, limpiar filtros, atajo que pre-aplica un filtro) lee, muestra o escribe algún grupo de datos que la consulta base no toca? | NO → mismo FP de consulta: los parámetros viajan en su Entry y el criterio se cubre con `current_movement`. SÍ → FP propio (N16 si es otra presentación de los mismos datos) |
| N-REKEY | Nueva partición de entidad ya medida | ¿La HU introduce una re-partición/discriminador nuevo de una entidad que YA se mide (mismo `data_group`, sin nuevo movimiento COSMIC)? | SÍ (mismo `data_group`) → 0 CFP delta. Contraejemplo: valores que comparten prefijo de nombre pero son un discriminador nuevo (nuevo `data_group`) → SÍ cuenta |
| N-ALCANCE | Sección `### Alcance y Continuidad` vincula antes de clasificar | La HU declara explícitamente qué SÍ/NO se construye en esa sección | Esa declaración tiene PRECEDENCIA sobre cualquier inferencia — no ignorarla aunque el resto de la HU sugiera otra cosa (mismo mecanismo que la Regla N-ALCANCE equivalente en PNF, ver `pnf-measure/references/clasificacion.md`). **Excepción explícita:** para la afirmación "esta funcionalidad extiende el proceso X", la precedencia cubre identidad/frontera (QUÉ proceso), NO exime de la cita verificable de N-DELTA — ver esa fila |
| N-DELTA | Medición delta vs. completa (`PRIOR_MEASUREMENT_SEARCH`) | **Aplica a TODA HU de modificación sobre funcionalidad existente** (los ejemplos de `SKILL.md` — "agregar columna a tabla", "cambiar filtro", "añadir campo a formulario" — no son casos de re-partición de entidad; N-DELTA no depende de que N-REKEY haya intervenido). Precondición: ¿el normalizador localizó y puede citar el path exacto de un `medicion-cosmic.json` anterior cuyo `functional_processes[]` ya paga el movimiento/estructura en cuestión? (Una declaración de continuidad en la HU, con o sin sección `### Alcance y Continuidad`, NO cuenta como cita — solo fija identidad/frontera, ver N-ALCANCE) | SÍ (`found`, con path citado) → contar SOLO los movimientos NUEVOS o MODIFICADOS respecto a lo ya citado; el resto queda documentado con esa referencia, no se re-cuenta. NO (`not_found`) → medir el FP **COMPLETO** (todos los movimientos, Entry disparador incluido), sin excepción por movimiento ni por patrón — el default es "completo", nunca "asumir que ya se midió" (fuente empírica y detalle completo: `SKILL.md`, sección "Regla de medición delta"). **Cuando la HU también involucra una re-partición de entidad (N-REKEY):** N-REKEY resuelve primero, por movimiento — los que cierra en 0 CFP (paso 2) no vuelven a evaluarse aquí; N-DELTA solo gobierna el FP/patrón que contiene un movimiento que N-REKEY marcó "genuinamente nuevo" (2b). Ejemplo real de esa secuencia combinada: fixture `docs/hu_prueba/592635-N-ALCANCE-ofertas-plantas-con-obras/` |
| ZERO-CFP-GATE | DATA vs. REF (valor de config vs. constante en código) | ¿El valor que cambia vive en persistent storage/tabla de configuración, leído HOY por un movimiento COSMIC existente — o está hardcodeado en código fuente sin ningún movimiento que lo lea? | Persistido y leído por un movimiento existente → `DATA` (0 CFP). Hardcodeado sin persistencia → NUNCA `DATA`, es `REF` (o `BF` si corrige un defecto), aunque agregue branching nuevo |

## Fuera de alcance de esta tabla (juicio que depende de contexto no garantizado — Fase 3, no Fase 1)

- **La BÚSQUEDA de una medición previa citable en sí** (¿existe, y el normalizador la localizó?): eso sigue
  dependiendo de contexto que el input no garantiza (acceso al repositorio/proyecto, mediciones previas
  reales). Lo que YA está tabulado (fila N-DELTA arriba) es la decisión MECÁNICA una vez conocido el
  resultado de esa búsqueda (`found` con path citado vs. `not_found`) — eso no dependía de contexto no
  garantizado, solo vivía sin tabular, en prosa dispersa entre dos archivos con una fila (N-ALCANCE) que
  leída sola sugería lo contrario.
- **Reconocer un patrón `Custom`/`Report` describiendo la misma forma que otro patrón canónico** (alineación
  estructural entre normalizaciones que usaron nombres de patrón distintos para el mismo conjunto de
  movimientos): es un límite conocido y documentado del comparador (`step-02-cosmic.md`), no una regla de
  normalización que una tabla pueda cerrar — requiere identidad de FP estable por origen, no por patrón
  (Fase 2/3).

---

# 📄 FUENTE: cosmic/schemas/measurement-input.schema.json

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "$id": "metodo-ceiba/cosmic/measurement-input",
  "title": "COSMIC measurement-input",
  "description": "Salida ESTRUCTURADA de la normalización (skill cosmic-measure) y ENTRADA del motor. NO contiene el CFP: el motor lo calcula. Cada FP se clasifica con un pattern cerrado + entidad + flags + extras con evidencia.",
  "type": "object",
  "required": ["story_id", "strategy_id", "strategy_version", "policy_version", "classification", "functional_processes"],
  "additionalProperties": false,
  "properties": {
    "story_id": { "type": "string" },
    "story_title": { "type": "string" },
    "strategy_id": { "type": "string" },
    "strategy_version": { "type": "string" },
    "policy_version": { "type": "string" },
    "classification": {
      "type": "object",
      "required": ["is_zero_cfp"],
      "additionalProperties": false,
      "properties": {
        "is_zero_cfp": { "type": "boolean" },
        "category": { "type": ["string", "null"], "enum": ["T", "NF", "UI", "BF", "DOC", "REF", "DATA", "SPIKE", "TEST", null] },
        "justification": { "type": "string" }
      }
    },
    "functional_processes": {
      "type": "array",
      "description": "Vacío si is_zero_cfp = true.",
      "items": { "$ref": "#/definitions/functional_process" }
    }
  },
  "definitions": {
    "functional_process": {
      "type": "object",
      "required": ["fp_id", "name", "triggering_event", "functional_user_id", "pattern"],
      "if": { "properties": { "pattern": { "not": { "const": "Custom" } } } },
      "then": { "required": ["fp_id", "name", "triggering_event", "functional_user_id", "pattern", "primary_entity"] },
      "additionalProperties": false,
      "properties": {
        "fp_id": { "type": "string", "examples": ["FP-01"] },
        "name": { "type": "string" },
        "triggering_event": { "type": "string" },
        "context_trigger_id": { "type": "string", "description": "Identificador del trigger de contexto canonico del que se deriva este FP. Selector estable para el binder PNF (V8)." },
        "execution_scope": { "enum": ["primary", "replay", null], "description": "primary|replay: distingue el proceso original de su relanzamiento. Selector estable para el binder PNF (V8)." },
        "functional_user_id": { "type": "string", "description": "Debe existir en la Measurement Strategy." },
        "enhancement": { "type": "boolean", "description": "Mejora de un proceso ya medido en otra HU: solo trae los movimientos que esta HU agrega o modifica, y puede tener 1 (el tamano minimo de un cambio es 1)." },
        "pattern": {
          "enum": ["CRUD-Create", "CRUD-List", "CRUD-Detail", "CRUD-Update", "CRUD-Delete", "Report", "Import", "Export", "Login", "Approval", "Notification", "Custom"]
        },
        "primary_entity": { "type": ["string", "null"], "description": "Data group principal. Requerido para todo pattern != Custom (Regla N9: sustantivo exacto en singular). `null` es válido para pattern = Custom (no aplica), confirmado con datos reales (Punto 3, auditoría 2026-08-10 — fixture ESPI-64)." },
        "flags": {
          "type": "object",
          "additionalProperties": false,
          "properties": {
            "uniqueness_validation": { "type": "boolean", "description": "Create/Import: añade R(entidad) por validación de unicidad/existencia." },
            "validation_read": { "type": "boolean", "description": "Update/Delete: añade R(entidad) si el FP lee storage (concurrencia/validación/parcial/cascada/mostrar registro)." }
          }
        },
        "report_sources": { "type": "array", "items": { "$ref": "#/definitions/named_evidence" }, "description": "Solo Report: un Read por cada fuente, siempre con evidencia trazable." },
        "extra_entries": { "type": "array", "items": { "$ref": "#/definitions/extra_evidence" } },
        "extra_reads": { "type": "array", "items": { "$ref": "#/definitions/extra_evidence" } },
        "extra_writes": { "type": "array", "items": { "$ref": "#/definitions/extra_evidence" } },
        "extra_exits": { "type": "array", "items": { "$ref": "#/definitions/extra_evidence" } },
        "custom_movements": { "type": "array", "items": { "$ref": "#/definitions/custom_movement" }, "description": "Solo pattern = Custom." },
        "assumptions": { "type": "string" },
        "confidence": { "enum": ["HIGH", "MEDIUM", "LOW"] },
        "evidence_refs": { "type": "array", "items": { "type": "string" } },
        "source_refs": { "type": "array", "items": { "type": "string" }, "uniqueItems": true, "description": "Identificadores estructurados de evidencia para enlazar PNF sin depender del texto narrativo." }
      }
    },
    "named_evidence": {
      "type": "object",
      "required": ["data_group", "evidence"],
      "additionalProperties": false,
      "properties": {
        "data_group": { "type": "string" },
        "evidence": { "type": "string", "description": "Referencia trazable a la FUR (CA o texto)." },
        "source_refs": { "type": "array", "items": { "type": "string" }, "uniqueItems": true }
      }
    },
    "extra_evidence": {
      "type": "object",
      "required": ["data_group", "evidence"],
      "description": "Evidencia obligatoria (anti-inferencia), igual que report_sources.",
      "additionalProperties": false,
      "properties": {
        "data_group": { "type": "string" },
        "evidence": { "type": "string", "description": "Referencia trazable a la FUR (CA o texto)." },
        "source_refs": { "type": "array", "items": { "type": "string" }, "uniqueItems": true }
      }
    },
    "custom_movement": {
      "type": "object",
      "required": ["type", "data_group", "evidence"],
      "additionalProperties": false,
      "properties": {
        "type": { "enum": ["E", "X", "R", "W"] },
        "data_group": { "type": "string" },
        "evidence": { "type": "string" },
        "source_refs": { "type": "array", "items": { "type": "string" }, "minItems": 1, "uniqueItems": true }
      }
    }
  }
}
```
</archivo>

<archivo ruta="{project-root}/.ceiba-metodo/metodo-ceiba/cosmic/compiler/schemas/story-measurement-facts-custom.schema.json" sha256="b6ce0070b2ece62bb5a1302c3a61255ce8fa80af1c0603bca5c88c7a98d4a9a2">
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "$id": "metodo-ceiba/cosmic/compiler/story-measurement-facts-custom",
  "title": "story-measurement-facts-custom (contrato productivo de atomización canónica)",
  "description": "Contrato de hechos citados para HUs COSMIC Custom. Cada ruta local referencia un trigger ya confirmado en story-measurement-context.json. El número de procesos funcionales se deriva de context_trigger_id únicos, nunca del número de rutas internas propuestas.",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "story_id",
    "source_hash",
    "status",
    "confirmed_by",
    "confirmed_at",
    "triggering_events",
    "criteria_facts"
  ],
  "properties": {
    "mode": {
      "const": "custom"
    },
    "story_id": {
      "type": "string"
    },
    "story_title": {
      "type": "string"
    },
    "source_hash": {
      "type": "string",
      "pattern": "^sha256:"
    },
    "status": {
      "const": "confirmed"
    },
    "confirmed_by": {
      "type": "string",
      "minLength": 1
    },
    "confirmed_at": {
      "type": "string",
      "minLength": 1
    },
    "triggering_events": {
      "type": "array",
      "minItems": 1,
      "description": "Una ruta de datos local. Varias rutas pueden compartir context_trigger_id y pertenecen entonces al mismo proceso funcional.",
      "items": {
        "$ref": "#/definitions/triggering_event"
      }
    },
    "criteria_facts": {
      "type": "array",
      "minItems": 1,
      "description": "UN elemento por CADA criterio de aceptación numerado de la HU (C0, C1, C2...) — exhaustivo, no solo los que 'parecen' tener movimiento. Fuerza a la extracción a rendir cuentas de todos, no a asociar movimientos libremente.",
      "items": {
        "$ref": "#/definitions/criterion_facts"
      }
    }
  },
  "definitions": {
    "citation": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "quote",
        "source"
      ],
      "properties": {
        "quote": {
          "type": "string",
          "description": "Texto LITERAL de la HU (se verifica como subcadena real — citas fabricadas bloquean, ver citationVerifier.mjs)."
        },
        "source": {
          "type": "string",
          "description": "Ubicación citable (ej. 'C0', 'C4')."
        }
      }
    },
    "triggering_event": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "trigger_ref",
        "context_trigger_id",
        "execution_semantics",
        "value",
        "citation",
        "actor"
      ],
      "properties": {
        "trigger_ref": {
          "type": "string",
          "description": "Referencia local de una ruta interna; no determina fp_id ni atomización."
        },
        "context_trigger_id": {
          "type": "string",
          "minLength": 1,
          "description": "ID exacto de story-measurement-context.triggers[].id; única clave de atomización del proceso funcional."
        },
        "execution_semantics": {
          "enum": [
            "primary",
            "replay"
          ],
          "description": "primary ejecuta un proceso por su propio trigger; replay vuelve a ejecutar los movimientos de procesamiento de otro trigger canonico."
        },
        "replays_context_trigger_id": {
          "type": "string",
          "minLength": 1,
          "description": "Obligatorio para replay: trigger canonico primario cuyos movimientos role=processing se heredan mecanicamente."
        },
        "value": {
          "type": "string"
        },
        "citation": {
          "$ref": "#/definitions/citation"
        },
        "actor": {
          "$ref": "#/definitions/cited_value",
          "description": "Texto literal de quién/qué dispara este evento (ej. 'Scheduler', 'el Administrador') — se resuelve contra strategy.functional_users, igual que en el pipeline CRUD-Create."
        }
      },
      "allOf": [
        {
          "if": {
            "properties": {
              "execution_semantics": {
                "const": "replay"
              }
            },
            "required": [
              "execution_semantics"
            ]
          },
          "then": {
            "required": [
              "replays_context_trigger_id"
            ]
          },
          "else": {
            "not": {
              "required": [
                "replays_context_trigger_id"
              ]
            }
          }
        }
      ]
    },
    "criterion_facts": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "criterion_id",
        "trigger_ref",
        "has_movement"
      ],
      "properties": {
        "criterion_id": {
          "type": "string",
          "description": "ID del criterio de aceptación tal cual aparece en la HU (ej. 'C0', 'C4')."
        },
        "trigger_ref": {
          "type": "string",
          "description": "Ruta local a la cual pertenece el criterio; el FP se obtiene del context_trigger_id de esa ruta."
        },
        "has_movement": {
          "type": "boolean"
        },
        "movements": {
          "type": "array",
          "description": "Requerido si has_movement=true. UN objeto por movimiento E/X/R/W que este criterio introduce — cada uno con su propia cita (no fusionar 2 movimientos bajo 1 cita compartida; no dejar sin citar ninguno).",
          "items": {
            "$ref": "#/definitions/movement_fact"
          }
        },
        "reason_no_movement": {
          "type": "string",
          "description": "Requerido si has_movement=false — por qué este criterio no introduce un movimiento nuevo (ej. 'presentación/UI, sin dato nuevo', 'regla de negocio interna sobre un movimiento ya contado en C4', 'redundante con C1')."
        },
        "coverage_resolution": {
          "$ref": "#/definitions/coverage_resolution",
          "description": "Prueba estructurada de cobertura para todo criterio sin movimiento. Evita excluir alcance solo mediante una explicacion narrativa."
        },
        "judgments": {
          "type": "array",
          "description": "Juicios declarados: puntos donde la normalizacion tuvo que DECIDIR algo que la HU no dice de forma inequivoca. Opcional y aditivo. Cada elemento sigue medicion/schemas/judgment.schema.json y se valida con medicion/judgments.mjs (el schema no puede expresar dos reglas: proposed debe estar entre options, y la pregunta no puede usar jerga de medicion). El schema AHORA si restringe la forma: antes era `items: {type: object}` y aceptaba cualquier cosa, asi que una rama que escribiera `rationale` en vez de `why` producia un artefacto valido cuyos juicios `judgments-cli` rechazaba despues — y la dimension se quedaba sin preguntas (corrida real 2026-09-20).",
          "items": {
            "type": "object",
            "required": [
              "judgment_id",
              "kind",
              "question",
              "options",
              "proposed",
              "why",
              "citation"
            ],
            "properties": {
              "judgment_id": {
                "type": "string",
                "description": "Unico en TODO el artefacto, no solo dentro del criterio."
              },
              "kind": {
                "enum": [
                  "movimiento",
                  "has_movement",
                  "patron",
                  "data_group",
                  "absorcion"
                ]
              },
              "question": {
                "type": "string",
                "description": "En lenguaje de NEGOCIO. La contesta quien conoce el dominio, no quien mide."
              },
              "options": {
                "type": "array",
                "minItems": 2,
                "items": {
                  "type": "string"
                }
              },
              "proposed": {
                "type": "string",
                "description": "Debe ser una de las options (lo valida judgments.mjs, el schema no puede expresarlo)."
              },
              "why": {
                "type": "string",
                "description": "Por que hubo que decidir. El campo se llama `why`, NO `rationale`."
              },
              "citation": {
                "type": "object",
                "description": "El fragmento de la HU sobre el que se decidio."
              }
            }
          }
        }
      },
      "allOf": [
        {
          "if": {
            "properties": {
              "has_movement": {
                "const": true
              }
            },
            "required": [
              "has_movement"
            ]
          },
          "then": {
            "required": [
              "movements"
            ]
          }
        },
        {
          "if": {
            "properties": {
              "has_movement": {
                "const": false
              }
            },
            "required": [
              "has_movement"
            ]
          },
          "then": {
            "required": [
              "reason_no_movement",
              "coverage_resolution"
            ]
          }
        }
      ]
    },
    "cited_value": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "value",
        "citation"
      ],
      "properties": {
        "value": {
          "type": "string"
        },
        "citation": {
          "$ref": "#/definitions/citation"
        }
      }
    },
    "movement_fact": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "type",
        "role",
        "data_group_raw",
        "citation"
      ],
      "properties": {
        "type": {
          "enum": [
            "E",
            "X",
            "R",
            "W"
          ]
        },
        "role": {
          "enum": [
            "triggering_entry",
            "processing"
          ],
          "description": "triggering_entry identifica la Entry que inicia el FP y no se hereda en un replay; processing si se hereda."
        },
        "data_group_raw": {
          "type": "string",
          "description": "Nombre CRUDO citado tal cual aparece en la HU — SIN canonicalizar (eso lo hace compile con dataGroupAlias.mjs, nunca la extracción)."
        },
        "citation": {
          "$ref": "#/definitions/citation"
        },
        "change": {
          "enum": [
            "new",
            "modified",
            "unchanged"
          ],
          "description": "Solo cuando la HU cambia un proceso ya medido en otra HU (mejora). modified: esta HU cambia este movimiento (cuenta aunque la otra HU lo cuente). unchanged: solo para la Entry disparadora del proceso existente; lo identifica pero no suma. Lo que la HU no cambia no se declara como movimiento: su criterio se cubre con prior_measurement."
        }
      },
      "allOf": [
        {
          "if": {
            "properties": {
              "role": {
                "const": "triggering_entry"
              }
            },
            "required": [
              "role"
            ]
          },
          "then": {
            "properties": {
              "type": {
                "const": "E"
              }
            }
          }
        }
      ]
    },
    "movement_signature": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "type",
        "data_group_raw"
      ],
      "properties": {
        "type": {
          "enum": [
            "E",
            "X",
            "R",
            "W"
          ]
        },
        "data_group_raw": {
          "type": "string",
          "minLength": 1
        }
      }
    },
    "coverage_resolution": {
      "oneOf": [
        {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "kind"
          ],
          "properties": {
            "kind": {
              "const": "no_data_movement"
            }
          }
        },
        {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "kind",
            "criterion_id",
            "movement"
          ],
          "properties": {
            "kind": {
              "const": "current_movement"
            },
            "criterion_id": {
              "type": "string",
              "minLength": 1
            },
            "movement": {
              "$ref": "#/definitions/movement_signature"
            }
          }
        },
        {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "kind",
            "reference_id",
            "fp_id",
            "movement"
          ],
          "properties": {
            "kind": {
              "const": "prior_measurement"
            },
            "reference_id": {
              "type": "string",
              "minLength": 1
            },
            "fp_id": {
              "type": "string",
              "minLength": 1
            },
            "movement": {
              "$ref": "#/definitions/canonical_movement_signature"
            }
          }
        }
      ]
    },
    "canonical_movement_signature": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "type",
        "data_group"
      ],
      "properties": {
        "type": {
          "enum": [
            "E",
            "X",
            "R",
            "W"
          ]
        },
        "data_group": {
          "type": "string",
          "minLength": 1
        }
      }
    }
  }
}
</archivo>
