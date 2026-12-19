# Carta QR · La Bolita Negra

**Desplegado en Vercel:** https://carta-qr-bay.vercel.app — carta: https://carta-qr-bay.vercel.app/bar/la-bolita-negra · QR: https://carta-qr-bay.vercel.app/bar/la-bolita-negra/qr

Carta digital para bares hecha con **Next.js 16 y App Router**. El cliente escanea el QR de la mesa y ve la carta en el móvil. Cuando se acaba un plato o cambia un precio, el bar lo cambia desde su panel y la carta se actualiza al momento, sin volver a imprimir nada. Es la Misión 6 (Boss Final) de Programación Web I. El primer bar es **La Bolita Negra** (vermutería en la Cava Baja), con su carta real: vermuts, croquetas, gildas, tapas, vinos, cócteles y bebidas.

## Cómo arrancarlo

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # tests con Vitest
npm run build    # build de producción
```

- Carta: `/bar/la-bolita-negra`
- QR para imprimir: `/bar/la-bolita-negra/qr`
- Panel del bar: `/bar/la-bolita-negra/panel`. La clave de prueba es `bolita2026` y está en `data/bares.json`.

## Qué hay en cada sitio

| Ruta | Qué es |
| --- | --- |
| `app/layout.js` | Layout raíz: cabecera y pie |
| `app/page.js` | Portada con la bienvenida del bar y el botón "Ver la carta" |
| `app/bar/[slug]/layout.js` | Layout anidado con el logo y el menú del bar (Carta, QR, Panel) |
| `app/bar/[slug]/page.js` | Ruta dinámica: la carta que ve el cliente |
| `components/CalculadoraCroquetas.jsx` | Calcula el precio de otra cantidad de croquetas (cliente) |
| `components/MenuSecciones.jsx` | Menú pegajoso que marca la sección en la que estás (cliente) |
| `components/BotonTema.jsx` | Botón de modo claro / oscuro (cliente) |
| `app/bar/[slug]/qr/page.js` | QR generado en el servidor con la librería `qrcode` |
| `app/bar/[slug]/panel/page.js` | Panel del dueño (usa `components/PanelBar.jsx`, de cliente) |
| `app/not-found.js` · `app/bar/[slug]/error.js` · `loading.js` | Bar que no existe, error y carga |
| `app/api/bares/...` | Mi API (Route Handlers) |
| `lib/db.js` | Lee y guarda `data/bares.json` |
| `lib/carta.js` | Funciones puras (agrupar, precios, croquetas) que pruebo con Vitest |
| `lib/esquemas.js` | Esquemas de **Zod** que validan lo que llega a la API |

### La API

La carta se puede leer sin clave. Para cambiarla hace falta la clave del bar en la cabecera `x-clave`.

| Método y ruta | Respuesta |
| --- | --- |
| `GET /api/bares` | 200 con los bares (nunca devuelve la clave) |
| `GET /api/bares/[slug]/platos` | 200 con la carta · 404 si el bar no existe |
| `POST /api/bares/[slug]/platos` | 201 con el plato creado · 400 datos mal o no es JSON · 401 clave mal · 404 |
| `PATCH /api/bares/[slug]/platos/[id]` | 200 (agotado o precio) · 400 · 401 · 404 si el bar o el plato no existe |
| `DELETE /api/bares/[slug]/platos/[id]` | 204 sin cuerpo · 401 · 404 |

Cualquier otro método devuelve 405 (lo hace Next solo).

## Decisiones

- **Servidor por defecto.** La carta, el layout del bar y el QR se generan en el servidor. Al móvil del cliente le llega HTML ya hecho, sin JavaScript para pintar la carta. Leen los datos llamando directamente a `lib/db.js`, no haciendo `fetch` a mi propia API.
- **`'use client'` solo en seis componentes pequeños.** `PanelBar.jsx` tiene formulario, botones y estado, y es lo que consume la API con `POST`, `PATCH` y `DELETE`. `CalculadoraCroquetas.jsx` tiene botones de + y −. `MenuSecciones.jsx` necesita saber por dónde va el scroll y `BotonTema.jsx` cambia una clase en `<html>`, y las dos cosas solo se pueden hacer en el navegador. `BotonQR.jsx` abre y cierra la ventana con el QR para compartir la carta; el SVG del QR se genera en el servidor (`lib/qr.js`) y le llega ya hecho. `SelectorIdioma.jsx` guarda el idioma en una cookie y pide al servidor que vuelva a pintar la carta (`router.refresh()`). El resto de la carta llega al móvil ya hecha.
- **Modo oscuro, porque el bar está decorado de negro.** Hay un botón arriba a la derecha. Los colores están en variables CSS (`--crema`, `--tinta`, `--tarjeta`...) que cambian cuando `<html>` tiene la clase `dark`, así que las clases de Tailwind son las mismas en los dos modos. La elección se guarda en `localStorage`. Si el cliente nunca ha elegido, se usa lo que tenga puesto su móvil. Un script pequeño en el layout raíz pone la clase antes de pintar, para que no haya un destello blanco. El QR se queda siempre negro sobre blanco, para que se pueda escanear.
- **Pensada para el cliente sentado en la mesa.** La revisé haciéndome pasar por cliente en tres rondas (móvil, móvil pequeño y escritorio); las notas están en `revision-cliente.md`. Lo que cambió: la carta solo enseña el bar (lo del dueño está en el pie), avisa de que se pide en la barra, tiene un menú para saltar de sección, las croquetas salen en una tabla con la tapa, la media y la ración ya calculadas, y los agotados bajan al final de su sección.
- **Croquetas: formatos con precio propio y sueltas.** La tapa (3), la media ración (5) y la ración (8) tienen su precio en la carta, guardado en el bar (`croquetas` en `data/bares.json`). A partir de la tapa también se piden sueltas; el precio de la suelta es el `precio` de cada sabor. `precioCroquetas()` coge el formato más grande que quepa y suma las sueltas (4 = tapa + 1, 7 = media + 2). Es una función pura con sus tests.
- **Carta en cinco idiomas (español, inglés, francés, portugués e italiano)**, porque en la Cava Baja hay muchos turistas. El selector está arriba a la izquierda. La carta se sigue escribiendo en español y `lib/idiomas.js` tiene los textos de la página y un diccionario con cada plato y descripción; si el bar añade un plato que no está en el diccionario, sale en español y nada se rompe. El servidor elige el idioma con la cookie `idioma` o, si el cliente nunca ha elegido, con el idioma de su móvil (cabecera `Accept-Language`), así que un turista la ve directamente en su idioma. Tiene sus tests.
- **`notFound()` en el layout del bar.** Si el slug no existe, ni siquiera se pinta el logo ni el menú: se ve directamente `app/not-found.js`.
- **Validación con Zod en el servidor (lo de la M4).** La API no se fía de lo que manda el navegador: `esquemaPlato` y `esquemaCambios` comprueban nombre, categoría y precio (acepta "3,6" con coma) y solo dejan pasar esos campos, así que si alguien manda campos de más se ignoran. Zod está en un fichero que solo usan los Route Handlers, para que no lo descargue el móvil del cliente.
- **La clave no sale nunca del servidor.** `getBares()` y `getBar()` la quitan antes de devolver nada, y la API solo la compara.
- **El QR usa el dominio real** (cabecera `host`). Así sirve igual en localhost que publicado.

## Tests (puntos extra U7)

`lib/carta.test.js` tiene 9 tests de casos límite: precio escrito con coma ("2,5", como se escribe en España), precio 0, negativo, vacío o texto, nombre hecho solo de espacios, categoría en minúsculas, menos de 3 croquetas (no se puede), que la tapa, la media y la ración cuesten lo que dice la carta y no unidades × precio, 4, 7 y 9 croquetas (formato + sueltas), orden de la carta sin secciones vacías, un `PATCH` que cambia solo el precio o que llega vacío, y que los agotados bajen al final sin desordenar el resto. `lib/idiomas.test.js` tiene 3 más: traducir un plato, que un plato sin traducción salga en español, y elegir el idioma por la cookie o por el del móvil.

## Uso de IA

Usé un agente de código (**Claude**). Generó la mayor parte del código y yo lo supervisé, lo probé y decidí el producto.

- **Qué le pedí:** primero salió una versión de AforoYa y la descarté porque es un proyecto de grupo y esta entrega es individual. Luego le pedí *"quiero hacer una api que me vaya a ser útil"* y que se le pudiera sacar algún beneficio. Elegí la carta QR para bares, *"el bar se va a llamar La Bolita Negra"*, y le pasé el logo y la carta: croquetas (mínimo la tapa de 3, luego por unidad; media ración 5 y ración 8), gildas y platos.
- **Dónde se equivocó y cómo lo vi:**
  1. Al probar el panel, poner el precio "2,5" daba error, porque `Number("2,5")` es `NaN`. Un camarero en España lo escribe con coma. Se añadió `aNumero()`, que acepta coma o punto, y un test para ese caso.
  2. En una primera versión simuló una base de datos lenta con `setTimeout`, y con Cache Components (activado por defecto en Next 16) `npm run build` falló con "uncached data during prerendering". Se quitó y se añadieron `loading.js` como Suspense para las páginas que leen el JSON.
  3. En `error.js` las versiones antiguas usan la prop `reset`. En Next 16 la documentación que viene en `node_modules/next/dist/docs` usa `retry`, así que se comprobó ahí.
- **Cómo lo verifiqué:** `npm run build` sin errores, `npm test` en verde, probé cada código de la API (200, 201, 204, 400, 401, 404 y 405) y usé la web en móvil y en escritorio: añadir un plato, marcarlo agotado, verlo tachado en la carta, quitarlo, calcular croquetas sin poder bajar de 3 y abrir un bar que no existe.
- **Qué hice a mano:** elegir el producto y el bar, el logo, revisar el código y probarlo.

## Autopsia

1. **Guardar los datos en un fichero JSON y no en un array en memoria.** En memoria era más sencillo, pero los Route Handlers y las páginas se pueden ejecutar en módulos distintos y no ver los mismos datos, y además todo se perdía al reiniciar. La alternativa buena sería una base de datos (SQLite o Supabase). La descarté por ahora porque para un bar basta el JSON. El límite es que en Vercel el disco es de solo lectura, así que allí la carta se ve pero el panel no puede guardar.
2. **Clave por bar en una cabecera y no un login con usuarios.** Un login de verdad (NextAuth, cookies) es lo correcto para venderlo, pero es mucho más código y no es lo que evalúa esta misión. Con la clave el panel ya no queda abierto a cualquiera, y la clave nunca llega al navegador del cliente.
