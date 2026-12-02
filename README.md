# Estilo Google TV · tema para Kino TV

Tema para **toda la app** de Kino (celular y TV) inspirado en la interfaz de Google TV y en los colores dinámicos de Material You: fondos grafito con un tinte suave, tarjetas muy redondeadas, botones en píldora y un acento pastel distinto en cada tema.

> **Aviso:** es un tema no oficial hecho por un fan, sin relación con Google. El logo y el icono son dibujos originales (una pantalla de TV con botón de play y cuatro puntos de colores), no material oficial de ninguna marca.

Es un plugin de **solo temas**: los temas son datos en `kino-plugin.json` (`appThemes`). No usa la red (`"hosts": []`) y no pide permisos. Guía oficial: <https://kinotvapp.github.io/kino-plugins/themes/>

> Requiere **Kino 0.9.81 o posterior** (`apiVersion` 18).

## Los cuatro temas

| id | Nombre | Acento | Fondo |
|---|---|---|---|
| `gtv-blue` | Azul Cielo | azul pastel `#A8C7FA` | grafito azulado |
| `gtv-mint` | Verde Menta | verde `#6DD58C` | grafito verdoso |
| `gtv-lilac` | Lila | lila `#D0BCFF` | grafito violeta |
| `gtv-coral` | Coral | coral `#FFB4A8` | grafito cálido |

Los cuatro comparten forma y movimiento; solo cambia la familia de color, como cuando Material You toma el color de tu fondo de pantalla.

> No cambies nunca un `id` después de publicar: de él cuelgan la elección y los ajustes de cada persona.

## Qué hay en cada parte

- **Forma.** Tarjetas y canales con radio 24 dp, botones en píldora (28), chips de 20, diálogos de 28 y campos de 16. Sin bordes (`*Border` en 0): Google TV separa con color y sombra suave, no con líneas.
- **Foco.** Blanco puro, con texto negro encima, para que el elemento seleccionado se vea claro desde el sofá.
- **Logo.** `logo.wordmark` (menú lateral, cabecera del celular, riel abierto de la TV) lleva una pantalla de TV redondeada con un botón de play y cuatro puntos de colores debajo, y «KINO» en letras con terminaciones redondeadas. `logo.mark` (riel cerrado de la TV) es solo la pantalla y los puntos. La pantalla usa `accent` y el play `textPrimary`; los cuatro puntos llevan colores fijos (azul, rojo, amarillo y verde). Kino conserva su propio logo en la pantalla de inicio y en las pantallas de decisión.
- **Reproductor.** Botones circulares, botón de play grande (`playButtonScale` 1,4; 1,5 en TV) y barra de reproducción fina pero visible (1,1; 1,2 en TV).
- **Movimiento.** Fundidos de 300 ms, zoom de foco discreto (1,05) y deriva lenta del héroe activa.
- **Tipografía.** Kino no permite cargar una fuente desde un tema (solo escalas): `titleScale` 1,08 da títulos algo mayores. No incluye la tipografía de Google.
- **Experiencia.** `"experience": "full"`. Kino pregunta al activar el tema y nada cambia sin tu «sí».
- **Plugins de terceros.** `"pluginColors": "override"`: el tema manda también sobre los colores `theme` de otros plugins. Se puede apagar con el interruptor **Colores de los plugins**.

## Personalizar (Ajustes ▸ Apariencia ▸ Personalizar)

Se puede cambiar el acento (azul, menta, lila, coral o amarillo suave), el redondeo de las tarjetas (0–32), la duración del fundido (0–600 ms), la escala de letra (1,0–1,3) y el fondo.

## Pantalla de presentación

`plugin.js` exporta `screen` y `screenEvent` para una página con un botón por tema (`go.useTheme`). Se abre desde la pestaña de ajustes del plugin con **Ver presentación** y lee `activeTheme` para alternar «Activar» y «Desactivar».

## Archivos

```
kino-plugin.json   manifiesto, cuatro temas y logos vectoriales
plugin.js          pantalla de presentación (los temas no necesitan código)
icon.png           icono 256×256 del plugin
README.md          este archivo
```

## Probar

Con el kit oficial de plugins de Kino:

```bash
node sdk/validate.mjs .                                                       # formato y advertencias, celular y TV
node sdk/run.mjs --context '{"activeTheme":"gtv-blue"}' . screen               # pantalla con el tema activo
```

Los cuatro temas cumplen en mis comprobaciones las protecciones de legibilidad de Kino (fondo oscuro, `accent` y `focus` ≥ 3:1 sobre el fondo, `onAccent` y texto ≥ 4,5:1), y todos los rellenos de los logos usan solo colores permitidos. Aun así, confirma con el validador oficial y mira el resultado en **Ajustes ▸ Apariencia** antes de publicar. Los logos usan arcos SVG que no pude rasterizar en mi entorno: revísalos en la vista previa.

## Publicar

1. Sube la carpeta a un repositorio de GitHub.
2. Sigue <https://kinotvapp.github.io/kino-plugins/publish/>.
3. `categories: ["themes"]` lo lista en **Temas** en la tienda de plugins.

El manifiesto pesa unos 12 KB de los 16 KB permitidos.

## Propuesta visual del icono (`icon.png`)

- **Fondo:** grafito con cuatro halos difusos en las esquinas (azul, lila, verde y coral), como el fondo dinámico de una interfaz Material You.
- **Símbolo:** una pantalla de TV de bordes muy redondeados con marco azul pastel, un botón de play blanco en el centro, una peana en píldora y cuatro puntos de colores debajo.
- **Marco:** un borde fino gris.

Puedes reemplazarlo por un PNG tuyo cuadrado de hasta 128 KB con el mismo nombre `icon.png`.
