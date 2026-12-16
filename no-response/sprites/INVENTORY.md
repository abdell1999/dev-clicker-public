# Inventario de sprites — NO RESPONSE

Generado por `tools/export_gba_art.py` desde `abdell-gba` en el commit `ca61c16` (solo lectura).
Arte del GBA: licencia MIT, © 2026 abdell.gba starter contributors (texto en `LICENSE-abdell-gba.txt`).
Fondos de escena sin la barra de diálogo del GBA (240×144); los personajes son originales de este repo.
Se excluyen por diseño los motivos de terceros del GBA (estante y pantalla de colección de marca registrada).

| archivo | origen | símbolo | autor | licencia | modificaciones | redistribución |
|---|---|---|---|---|---|---|
| `bg-act1.png` | `include/bedroom_tiles.h` | bedroom_tiles | Abdell (abdell.gba) | MIT — LICENSE-abdell-gba.txt | 9×15 tiles (sin barra de diálogo) | sí, con el aviso MIT |
| `bg-act2.png` | `source/generated/world_data.inc + include/tech_tiles.h` | tech_map, tech_tiles | Abdell (abdell.gba) | MIT — LICENSE-abdell-gba.txt | filas 0–8 (sin barra); Nora (TILE_TECH_OPERATOR) sustituida por plaza | sí, con el aviso MIT |
| `bg-act3.png` | `source/generated/world_data.inc + include/lab_tiles.h` | lab_map, lab_tiles | Abdell (abdell.gba) | MIT — LICENSE-abdell-gba.txt | filas 0–8 (sin barra); Iris (TILE_LAB_IRIS) sustituida por suelo | sí, con el aviso MIT |
| `bg-act4.png` | `source/generated/world_data.inc + include/lab_tiles.h` | lab_map, lab_tiles | Abdell (abdell.gba) | MIT — LICENSE-abdell-gba.txt | como bg-act3, recoloreado «futuro» (tono +0,45, saturación ×1,1) | sí, con el aviso MIT |
| `char-hero.png` | `tools/draw_characters.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original 24×32, 2 frames de idle | dentro de NO RESPONSE |
| `char-hero-back.png` | `tools/draw_characters.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original 24×32, 2 frames de idle | dentro de NO RESPONSE |
| `char-recruiter.png` | `tools/draw_characters.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original 24×32, 2 frames de idle | dentro de NO RESPONSE |
| `char-nora.png` | `tools/draw_characters.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original 24×32, 2 frames de idle | dentro de NO RESPONSE |
| `char-iris.png` | `tools/draw_characters.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original 24×32, 2 frames de idle | dentro de NO RESPONSE |
| `char-sara.png` | `tools/draw_characters.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original 24×32, 2 frames de idle | dentro de NO RESPONSE |
| `icons.png` | `tools/draw_icons.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, 42 iconos de 16×16 en rejilla de 8 columnas | dentro de NO RESPONSE |
| `orig-ats-screen.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |
| `orig-skyline.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |
| `orig-tie.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |
| `orig-daily-board.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |
| `orig-boxes.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |
| `orig-bots.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |
| `orig-portal.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |
| `orig-db-core.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |
| `orig-mail.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |
| `orig-papers.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |
| `orig-minibot.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |
| `orig-card.png` | `tools/draw_original_layers.py` | — | Abdell | © Abdell, sin licencia declarada en el repo | original, paleta del GBA | dentro de NO RESPONSE |

## Escena de Mi casa · E6

El archivo src/ui/components/HomeScene.vue contiene un SVG original de 160 × 82 unidades, dibujado con formas geométricas para NO RESPONSE. Incluye la habitación, las variantes de ventana y luz, el mobiliario, el equipo, el trofeo, el gato y el perro. La animación de respiración usa CSS y respeta el movimiento reducido. No incorpora imágenes, fuentes, texturas ni sprites externos.

## Retratos de Mi gente · E7

src/ui/components/PersonAvatar.vue dibuja en SVG de 24 × 24 unidades los retratos originales de Dani, Laura, Sara, Roberto y Lucía. Las variantes usan formas geométricas, colores, peinados, gafas y auriculares propios, sin archivos externos. Mi gente y el móvil comparten estos retratos.

## Oficina interactiva · R2.8

src/ui/components/OfficeObjects.vue contiene tres dibujos SVG originales de 32 × 28 unidades. El portátil, el móvil y el maletín se superponen a la escena. La barra del escritorio reutiliza el atlas de iconos del juego.

## Oficina viva · R2.9

OfficeCast.vue aporta la cafetera, la barra, la pizarra y la mesa en SVG original sobre una cuadrícula de 240 × 144. PersonAvatar.vue amplía los retratos propios a 24 × 32 para los personajes en movimiento. No se necesitan archivos externos.

## Álbum de finales · R2.13

AlbumScene.vue dibuja una ilustración SVG original de 192 × 64 unidades. El atardecer, las ventanas de la ciudad y la mesa con el monitor comparten una composición que varía según vida, universo y desenlace. AlbumPanel.vue reutiliza PersonAvatar.vue para los reencuentros. Sin recursos externos.

## Mundo visual · R2.15

SkyWindow.vue contiene el cielo, la ciudad y la vegetación originales en SVG de 48 × 28. OfficeView.vue coloca el ventanal y tres motivos de empresa en 240 × 144. PixelScene.vue superpone la gorra y el portátil sobre los sprites propios del protagonista en 24 × 32. HomeScene.vue anima las mascotas y el servidor. MilestoneBanner.vue usa confeti CSS. Sin archivos de terceros adicionales.

## Ciudad · R2.16

CityMap.vue dibuja calles, parques y seis edificios originales en SVG. Reutiliza el protagonista propio de char-hero.png. Las bufandas de CityMap.vue y PixelScene.vue son trazados originales. Los retratos proceden de PersonAvatar.vue. Sin recursos externos.

## Salón recreativo · R2.17

ArcadePanel.vue dibuja dos máquinas originales en SVG de 56 × 48 unidades. Los tableros usan CSS y símbolos de texto. Los retratos de los rivales proceden de PersonAvatar.vue. Sin recursos externos.

## Fuera de la oficina · R2.18

HomeScene.vue incluye dos recuerdos enmarcados y una segunda taza en SVG original. SocialPanel.vue utiliza iniciales y estilos propios. Sin recursos externos.
