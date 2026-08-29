# Reto Express — Gestor de Tareas Dockerizado

Aplicación **Angular 22** (standalone + signals, zoneless) que corre dentro de un
contenedor **Docker** con el servidor de desarrollo de Angular. No hace falta
instalar Node ni Angular CLI en el equipo: el contenedor instala las dependencias
y levanta el servidor.

## Fase 1 — Ejecución con Docker

Requisito: **Docker Desktop** en ejecución.

```bash
docker compose up --build
```

El contenedor hace `npm install` y luego `ng serve`. Cuando veas
`➜  Local:   http://localhost:4200/` abre esa URL en el navegador.

- La app queda en **http://localhost:4200**
- El código está montado como volumen → **recarga en caliente** al editar archivos
- Detener: `Ctrl+C` y luego `docker compose down`

Archivos de infraestructura:

| Archivo | Rol |
|---|---|
| [Dockerfile](Dockerfile) | Imagen `node:22-alpine`, instala deps y ejecuta `npm start` |
| [docker-compose.yml](docker-compose.yml) | Servicio `web`, puerto `4200:4200`, volumen del código + `node_modules` |
| [.dockerignore](.dockerignore) | Excluye `node_modules`, `dist`, `.angular`, `.git` del contexto |

## Fase 2 — Frontend implementado

Todo vive en [src/app/app.ts](src/app/app.ts) y [src/app/app.html](src/app/app.html):

| Concepto | Dónde |
|---|---|
| **Interpolación** `{{ }}` | `title` (signal) mostrado en el `<h1>` y la barra superior |
| **Pipe** `\| date:'fullDate'` | `hoy()` en el subtítulo, con locale `es` ([app.config.ts](src/app/app.config.ts)) |
| **Two-Way Data Binding** | `FormsModule` + `[(ngModel)]="nuevaTarea"` en el `<input>`; se ve en "Vista previa" |
| **Evento** `(click)` | Botón **Guardar** → `agregarTarea()` hace `push` al arreglo de tareas |
| **Control de flujo** `@if / @else` | Mensaje "No hay tareas todavía" cuando el arreglo está vacío |
| **Control de flujo** `@for` | Itera `tareas()` y pinta cada `<li>` con checkbox y botón de borrar |

Extras: marcar tarea como hecha, eliminar, "Limpiar todo", contador de
pendientes, tema claro/oscuro y persistencia en `localStorage`.

## Fase 3 — Entregables

- **Localhost:** app corriendo vía Docker Desktop en `http://localhost:4200`
- **GitHub:** este repositorio con todo el código + archivos de Docker

## Desarrollo sin Docker (opcional)

Requiere Node 20.19+ / 22.

```bash
npm install
npm start
```
