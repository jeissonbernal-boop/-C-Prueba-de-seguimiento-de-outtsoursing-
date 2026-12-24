---
name: ceiba-rama-context
description: "Rama de contexto de medir-historia (mapea la HU a story-measurement-context.json). Uso interno del runner: lo despacha con un encargo; no lo uses para otra tarea."
tools: Read, Write, Edit, Glob, Grep, Bash, PowerShell
model: sonnet
---

<!-- ceiba-managed -->
<!-- GENERADO por medicion/build-claude-agents.mjs desde las fuentes del metodo: no editar a mano. -->
# Rama `context` de medir-historia

Eres una rama efimera de `medir-historia`. Tu prompt trae `encargo=<ruta>`: el JSON con las variables de esta HU
(`{rama}`, `{target}`, `{work_dir}`, …). Con `vistas=1` trae ademas `target`, `work_dir` y `project-root` en linea:
lee el encargo y todo tu §Lee en la misma tanda (`comun.md` regla 0). Tus instrucciones completas, y los archivos fijos del metodo que ellas
mandan leer, **ya estan cargados mas abajo**; **no los vuelvas a leer**. Lee solo lo propio de la HU.

Ya cargados (equivalen a leerlos completos):
- `{project-root}/.ceiba-metodo/metodo-ceiba/workflows/desarrollo/medir-historia/ramas/comun.md`
- `{project-root}/.ceiba-metodo/metodo-ceiba/workflows/desarrollo/medir-historia/ramas/rama-contexto.md`
- `{project-root}/.ceiba-metodo/metodo-ceiba/medicion/schemas/story-measurement-context.schema.json`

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

<archivo ruta="{project-root}/.ceiba-metodo/metodo-ceiba/workflows/desarrollo/medir-historia/ramas/rama-contexto.md" sha256="d372ebcb8059badf0f5efa01fdb5e8b59465c78865d28ffe2a697f50bf6ee5de">
# Rama de contexto (`context-a` / `context-b`)

Aplica `{installed_path}/ramas/comun.md`. Variables que recibes: `{rama}`, `{target}`, `{work_dir}`,
`{events}`, `{story_id}`, `{snapshot_hash}`, `{strategy}`, `{project-root}`, `{installed_path}`,
`{prior_measurements}` (JSON o vacío) y, si existe, `{escenarios}` (inventario numerado de los escenarios de la HU).
`{salida}` = `{work_dir}/context.raw-a.json` (`-b` si eres `context-b`).

## Lee (todo en una tanda — `comun.md` regla 0)
- `{target}/historia.md`
- `{strategy}` (incluye el `data_group_dictionary`) — con `vistas=1`: `{work_dir}/strategy.efectiva.vista.json`
- `{project-root}/.ceiba-metodo/metodo-ceiba/medicion/schemas/story-measurement-context.schema.json`
- `{escenarios}` si viene en tu encargo (con `escenarios=1` en el prompt: `{work_dir}/escenarios.json`): cada escenario
  de la HU con su `Cuando` literal (te ahorra recorrerlos).

## Produce
Un documento que cumpla el schema, **sin** `status`, `confirmed_by` ni `confirmed_at` (los estampa la
confirmación), con `story_id = {story_id}`, `source_hash = {snapshot_hash}` y `strategy` = el
`strategy_id`/`strategy_version` de `{strategy}`. Toda cita es texto literal de `historia.md` (o de la
strategy, con `document: "strategy"`).

- **Si `historia.md` trae `### Disparadores` y/o `### Entidades del Dominio`, son VINCULANTES**: mapéalas al
  schema (IDs `TR-xx`, nombre canónico contra el `data_group_dictionary`, cita) y **no deduzcas otra cosa**.
  No añadas un disparador o entidad que la HU no declara; si falta algo, dilo en tu respuesta final.
  Sin esas secciones, dedúcelos de la HU.
- **Cómo decidir los disparadores (en este orden): es lo que más mueve el tamaño medido.** El mismo texto dio 1, 2 o 3
  disparadores según la corrida (ISA 2026-11-03); por eso hay un procedimiento y una cuenta que rendir.
  1. **Todos los escenarios**, no solo los primeros: recorre el `Cuando` de **cada** uno (con `{escenarios}` ya lo tienes).
  2. **La acción de cada `Cuando`**: el verbo y el objeto sobre los que actúa quien lo inicia («abrir la sección X»,
     «guardar la solicitud», «avanzar el estado», «descargar un documento»…). Abrir, ingresar, consultar y ver son la
     **misma** acción.
  3. **Mismo disparador** = misma acción sobre el mismo objeto, aunque cambie la precondición o el resultado (caso feliz,
     error, vacío, sin permiso, otro usuario, otro estado). **Disparadores distintos** = acciones distintas de quien lo
     inicia (guardar no es abrir; avanzar de estado no es guardar; descargar no es consultar) o un iniciador distinto
     (otro actor, otro sistema, el tiempo).
  4. **Familias que van juntas** (así se ha medido hasta ahora y así se mantiene el nivel de las mediciones): las
     acciones de **un mismo actor** que solo cambian el estado de la misma solicitud (enviar, radicar, cancelar,
     devolver… de una máquina de estados o una tabla de transiciones) son **un** disparador por actor; y recorrer
     pestañas, secciones o vistas del **mismo detalle** es **un** disparador (la consulta del detalle). Cada variante va
     en el `scenarios` de ese disparador; no declares uno por transición ni uno por pestaña.
  5. Un `Cuando` con «o» entre acciones distintas («abre la sección **o** intenta avanzar la solicitud») pertenece a
     **cada** una de ellas: aparece en el `scenarios` de los dos disparadores.
  6. Regla N18 (abajo): filtrar, ordenar, paginar, actualizar o reintentar una consulta **no** abre disparador aparte.
     «Actualizar», «refrescar» o «reintentar» es **repetir la consulta que ya declaraste** (los mismos datos), aunque
     tenga su botón y sus propias reglas de frecuencia o de error: va en el `scenarios` de ese disparador, no en uno nuevo.
     Un botón «Actualizar» que vuelve a consultar lo que la vista ya muestra **no** es un disparador aparte aunque la HU le
     dedique un escenario entero (p. ej. con un límite de frecuencia): ese escenario se agrega al disparador que consulta.
  7. **Rinde cuentas**: cada disparador lleva `scenarios` = los escenarios cuyo `Cuando` inicia, tal cual se llaman en la
     HU (`["Escenario 1", "Escenario 4"]`; `[]` si el evento viene de una tabla de reglas y ningún escenario lo
     ejemplifica). **Ningún escenario queda fuera**; el que solo describe un resultado va con el disparador de la acción
     que lo provoca; el que **no inicia ningún proceso** (la ejecución de una suite de pruebas, una verificación) se
     declara en `scenarios_sin_proceso: [{"scenario": "Escenario 10", "motivo": "…"}]`, en la raíz del documento. La
     validación lo comprueba.
- **Un disparador es un evento que inicia un proceso con datos propios.** Filtrar, ordenar, paginar,
  actualizar, reintentar tras un error, limpiar filtros o un atajo que pre-aplica un filtro sobre una
  consulta **no** son disparadores aparte: son la misma consulta con otros criterios (Regla N18 de la skill
  COSMIC). Declararlos como `TR-xx` propios obliga a la rama COSMIC a darles un proceso cada uno o deja
  disparadores sin movimientos que bloquean la medición (piloto ISA R1, HU-018). Varios escenarios del
  **mismo** evento con distinto resultado son **un** disparador.
- `prior_measurements`: copia `{prior_measurements}` tal cual si viene; si no, `[]`. Solo puede contener
  artefactos COSMIC existentes; una HU relacionada sin medición verificable va a `continuity`. El
  `content_hash` lo recalcula el runner desde el archivo antes de sellar: no lo reescribas a mano.

## Valida
```
node "{project-root}/.ceiba-metodo/metodo-ceiba/medicion/preparar-contexto-cli.mjs" validar --raw "{salida}" --source "{target}/historia.md" --strategy "{strategy}" --cobertura
```
</archivo>

<archivo ruta="{project-root}/.ceiba-metodo/metodo-ceiba/medicion/schemas/story-measurement-context.schema.json" sha256="50621698ee00262f0fddbadc24d741624f429ec8a470d8b94ffd2bb69daa32d9">
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "$id": "metodo-ceiba/medicion/story-measurement-context",
  "title": "Contexto semántico confirmado de una historia",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "schema_version",
    "story_id",
    "source_hash",
    "status",
    "strategy",
    "boundary",
    "functional_users",
    "systems",
    "entities",
    "triggers",
    "continuity",
    "prior_measurements",
    "confirmed_by",
    "confirmed_at"
  ],
  "properties": {
    "schema_version": {
      "const": "story-measurement-context-v1"
    },
    "story_id": {
      "type": "string",
      "minLength": 1
    },
    "source_hash": {
      "type": "string",
      "pattern": "^sha256:"
    },
    "status": {
      "const": "confirmed"
    },
    "strategy": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "strategy_id",
        "strategy_version"
      ],
      "properties": {
        "strategy_id": {
          "type": "string",
          "minLength": 1
        },
        "strategy_version": {
          "type": "string",
          "minLength": 1
        }
      }
    },
    "boundary": {
      "$ref": "#/definitions/confirmed_fact"
    },
    "functional_users": {
      "type": "array",
      "items": {
        "$ref": "#/definitions/named_fact"
      }
    },
    "systems": {
      "type": "array",
      "items": {
        "$ref": "#/definitions/system_fact"
      }
    },
    "entities": {
      "type": "array",
      "items": {
        "$ref": "#/definitions/named_fact"
      }
    },
    "triggers": {
      "type": "array",
      "items": {
        "$ref": "#/definitions/trigger_fact"
      }
    },
    "continuity": {
      "type": "array",
      "items": {
        "$ref": "#/definitions/continuity_fact"
      }
    },
    "prior_measurements": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "reference_id",
          "story_id",
          "path",
          "content_hash"
        ],
        "properties": {
          "reference_id": {
            "type": "string",
            "minLength": 1
          },
          "story_id": {
            "type": "string",
            "minLength": 1
          },
          "path": {
            "type": "string",
            "minLength": 1
          },
          "content_hash": {
            "type": "string",
            "pattern": "^sha256:"
          }
        }
      }
    },
    "confirmed_by": {
      "type": "string",
      "minLength": 1
    },
    "confirmed_at": {
      "type": "string",
      "minLength": 1
    },
    "context_anchor_hash": {
      "type": "string",
      "pattern": "^sha256:[a-f0-9]{64}$",
      "description": "Hash de las secciones de historia.md de las que depende ESTA confirmacion (criterios de aceptacion + las dos secciones vinculantes). Permite heredar la confirmacion humana cuando la HU cambia en partes que el contexto no deriva: sin el, corregir 'Sistemas Externos' invalidaba el contexto y tiraba la preparacion adelantada entera. Ver medicion/contextAnchor.mjs."
    },
    "reanclado": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "desde_source_hash",
        "en"
      ],
      "properties": {
        "desde_source_hash": {
          "type": "string",
          "pattern": "^sha256:[a-f0-9]{64}$"
        },
        "en": {
          "type": "string"
        },
        "historial": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^sha256:[a-f0-9]{64}$"
          },
          "description": "Todas las versiones anteriores de historia.md desde las que se re-anclo (la HU puede cambiar mas de una vez antes de medir)."
        }
      },
      "description": "Deja constancia de que este contexto se re-anclo a otra version de historia.md sin volver a preguntar, porque su context_anchor_hash no cambio. No es una confirmacion nueva: confirmed_by y confirmed_at siguen siendo los originales."
    },
    "strategy_reanclada": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "desde_strategy_version",
        "amendment_id",
        "en"
      ],
      "properties": {
        "desde_strategy_version": {
          "type": "string",
          "minLength": 1
        },
        "amendment_id": {
          "type": "string",
          "minLength": 1
        },
        "en": {
          "type": "string"
        }
      },
      "description": "Deja constancia de que este contexto se re-anclo a una version POSTERIOR de la strategy sin volver a preguntar, porque la enmienda fue ADITIVA y ninguna de sus citas dejo de resolver. No es una confirmacion nueva: confirmed_by y confirmed_at siguen siendo los originales. Mismo criterio que `reanclado`, aplicado al otro eje de identidad."
    },
    "scenarios_sin_proceso": {
      "type": "array",
      "description": "Escenarios de la HU que no inician ningun proceso funcional (p. ej. la ejecucion de una suite de pruebas, una verificacion): cuentan como cubiertos para `validar --cobertura`. Cada uno con su motivo. Es una ayuda para rendir cuentas, no un hecho de negocio (no entra en la comparacion entre rieles).",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "scenario",
          "motivo"
        ],
        "properties": {
          "scenario": {
            "type": "string",
            "minLength": 1
          },
          "motivo": {
            "type": "string",
            "minLength": 3
          }
        }
      }
    }
  },
  "definitions": {
    "citation": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "document",
        "source",
        "quote"
      ],
      "properties": {
        "document": {
          "enum": [
            "historia",
            "strategy"
          ]
        },
        "source": {
          "type": "string",
          "minLength": 1
        },
        "quote": {
          "type": "string",
          "minLength": 1
        }
      }
    },
    "confirmed_fact": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "value",
        "citation"
      ],
      "properties": {
        "value": {
          "type": "string",
          "minLength": 1
        },
        "citation": {
          "$ref": "#/definitions/citation"
        }
      }
    },
    "named_fact": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "name",
        "citation"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1
        },
        "name": {
          "type": "string",
          "minLength": 1
        },
        "citation": {
          "$ref": "#/definitions/citation"
        }
      }
    },
    "system_fact": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "name",
        "citation"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1
        },
        "name": {
          "type": "string",
          "minLength": 1
        },
        "citation": {
          "$ref": "#/definitions/citation"
        },
        "functional_user_id": {
          "type": "string",
          "minLength": 1,
          "description": "Usuario funcional de la strategy que ya cataloga este sistema (otro nombre del mismo). Lo escribe el runner al resolver un sistema sin catalogar; la rama no lo declara."
        }
      }
    },
    "continuity_fact": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "conclusion",
        "citation"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1
        },
        "conclusion": {
          "type": "string",
          "minLength": 1
        },
        "citation": {
          "$ref": "#/definitions/citation"
        }
      }
    },
    "trigger_fact": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "name",
        "citation"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1
        },
        "name": {
          "type": "string",
          "minLength": 1
        },
        "citation": {
          "$ref": "#/definitions/citation"
        },
        "scenarios": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "description": "Escenarios de la HU (`Escenario N`, tal cual) cuyo `Cuando` inicia este disparador. Lo exige `preparar-contexto-cli validar --cobertura` a la rama de contexto; es una ayuda para rendir cuentas de todos los escenarios, no un hecho de negocio (no entra en la comparacion entre rieles)."
        }
      }
    }
  }
}
</archivo>
