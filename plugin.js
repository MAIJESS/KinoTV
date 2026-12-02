// Estilo Google TV · tema para Kino TV (apiVersion 18)
//
// Los temas viven como datos en kino-plugin.json (appThemes): no corren código,
// no usan la red y no piden permisos. Este archivo solo dibuja una pantalla de
// presentación con un botón por tema (go.useTheme). Ajustes ▸ Apariencia sigue
// siendo la vía principal para activarlos.

const THEMES = [
  { id: "gtv-blue", es: "Azul Cielo", en: "Sky Blue" },
  { id: "gtv-mint", es: "Verde Menta", en: "Mint" },
  { id: "gtv-lilac", es: "Lila", en: "Lilac" },
  { id: "gtv-coral", es: "Coral", en: "Coral" },
];

export async function screen({ activeTheme }) {
  const buttons = THEMES.map((t) => {
    const on = activeTheme === t.id;
    return {
      type: "ElevatedButton",
      key: "theme-" + t.id,
      icon: on ? "check" : "star",
      labelText: on ? t.es + " · activo (desactivar)" : "Activar " + t.es,
      labelTextEn: on ? t.en + " · on (turn off)" : "Turn on " + t.en,
      onPressed: { go: { useTheme: { theme: on ? null : t.id } } },
    };
  });

  return {
    type: "SingleChildScrollView",
    children: [
      {
        type: "Column",
        padding: 16,
        gap: 12,
        children: [
          { type: "Badge", text: "INSPIRADO EN GOOGLE TV", textEn: "GOOGLE TV INSPIRED", color: "primary" },
          { type: "Text", text: "Limpio, redondo y tuyo", textEn: "Clean, round and yours", style: "h1" },
          {
            type: "Text",
            text: "Fondos grafito, tarjetas muy redondeadas, botones en píldora y cuatro acentos pastel.",
            textEn: "Graphite backgrounds, very round cards, pill buttons and four pastel accents.",
            style: "caption",
            color: "muted",
          },
          { type: "Divider" },
          {
            type: "Card",
            variant: "outlined",
            key: "about",
            children: [
              {
                type: "Text",
                text: "Sin bordes duros ni efectos agresivos: el color del tema se reparte por botones, foco y barra de reproducción como en los colores dinámicos de Material You.",
                textEn: "No hard borders or aggressive effects: the theme color spreads across buttons, focus and seek bar, like Material You dynamic colors.",
              },
            ],
          },
          { type: "Column", gap: 8, crossAxisAlignment: "stretch", children: buttons },
          {
            type: "Text",
            text: "También puedes cambiarlo en Ajustes ▸ Apariencia. Tema no oficial hecho por un fan; sin relación con Google.",
            textEn: "You can also switch it in Settings ▸ Appearance. Unofficial fan-made theme; not affiliated with Google.",
            style: "caption",
            color: "muted",
          },
        ],
      },
    ],
  };
}

export async function screenEvent() {
  // go.useTheme lo resuelve Kino directamente desde la pulsación del botón.
  return null;
}
