# DESIGN_REFRESH.md — Protege Colitas
# Refresh estético · Diciembre 2026 · Diseño: Claude Web (arquitecto) · Aprobación: Carlos
# Árbitro visual del refresh. Si una skill dice otra cosa, gana este documento.

---

## 0. Qué es y qué no es

- **Es:** un refresh ESTÉTICO. Misma plataforma, mismas páginas, mismas funciones, mismos datos.
- **No es:** cambio de APIs, Supabase, admin, validaciones ni flujos. `src/pages/api/**`, `src/lib/**` y `src/pages/admin/**` → NO TOCAR.
- **Objetivo:** que Protege Colitas se vea al nivel profesional de SYNTIdev (synti.dev) sin copiarlo.
  La armonía viene del oficio compartido (tipografía, superficies sólidas, rigor de tokens), no de la paleta.
  Protege Colitas conserva su identidad cálida: amarillo + marrón, fondo crema, nunca fondo oscuro (PRODUCT.md).

## 1. Lo que delata "hecho por IA" — PROHIBIDO

| Prohibido | Hoy está en | Reemplazo |
|---|---|---|
| Glassmorphism: `backdrop-filter`, blancos semitransparentes, `saturate()` | `global.css` `.glass-card`, `.input-glass` | Superficie blanca sólida + filete fino |
| Fondo en degradado (`linear-gradient` en `body`/`--bg`) | `global.css` | Crema plano `--crema` |
| Tarjetas que suben al pasar el cursor (`translateY` en hover) | `.glass-card:hover` | Sin movimiento; foco visible |
| **Barra de color en el borde izquierdo de tarjetas** (`border-left` de acento) | `LiveFeed.astro` | Ver §4 «Marca de tipo» |
| Emojis como iconografía de la interfaz | títulos de sección, chips, contadores («🎉») | Íconos SVG de trazo propio (o ninguno) |
| Cuatro tipografías (Inter, Fredoka, Syne, Nunito) | layouts y páginas | Dos: §3 |
| Google Fonts (servidor de terceros) | `Base.astro`, `BaseLayout.astro`, `index.astro`, admin | Fuentes autoalojadas en `public/fonts/` |
| Hex / rgba sueltos en componentes | 23× `#3D1C02`, 10× `#25D366`… | Solo tokens de `src/styles/tokens.css` |
| Mayúsculas espaciadas como etiqueta sobre cada título | contadores («PERDIDOS») | Minúscula normal, tamaño chico |
| Sombra difusa idéntica en todo (`0 8px 32px`) | `--card-shadow` | Un filete de 1px + sombra mínima (§2) |

> El contenido que escriben usuarios y moderadores (nombres, zonas, noticias, imágenes de banner) **no se edita**:
> si una noticia trae emojis, se muestran. La regla aplica a la interfaz.

## 2. Tokens (crear `src/styles/tokens.css`, importarlo antes de `global.css`)

```css
:root {
  /* Superficies */
  --crema:        #FBF6EC;   /* fondo general */
  --superficie:   #FFFFFF;   /* tarjetas, barras */
  --hundido:      #F4EDE0;   /* campos, zonas secundarias */
  --linea:        #E8DFD0;   /* filetes y bordes */
  /* Texto */
  --marron:       #3D1C02;   /* titulares y texto de peso (13,9:1 sobre crema) */
  --texto:        #2A1608;   /* cuerpo */
  --texto-suave:  #6B5547;   /* secundario (6,4:1 sobre crema) — reemplaza #6B7280 */
  /* Marca */
  --amarillo:     #F5A623;   /* acento; con texto --marron encima (8,4:1). Nunca texto amarillo sobre crema */
  --amarillo-suave:#FFF3D9;
  /* Estados de mascota — color de texto con su fondo suave (todos ≥ 4,5:1) */
  --perdido:      #B42318;  --perdido-fondo:    #FDECEA;
  --encontrado:   #1D4ED8;  --encontrado-fondo: #EAF1FE;
  --reunido:      #1F7A3D;  --reunido-fondo:    #E8F5EC;
  --adopcion:     #8A4B00;  --adopcion-fondo:   #FFF3D9;
  /* WhatsApp: verde oscuro para que el texto blanco pase AA (#25D366 da 1,98:1) */
  --wa:           #12804A;
  /* Forma */
  --r-tarjeta: 16px;  --r-campo: 12px;  --r-pill: 999px;  --r-foto: 12px;
  --e-tarjeta: 0 0 0 1px var(--linea), 0 1px 2px rgba(61,28,2,.06);
  --toque: 44px;
  /* Espacio (base 4) */
  --s-1: 4px; --s-2: 8px; --s-3: 12px; --s-4: 16px; --s-5: 24px; --s-6: 32px; --s-7: 48px; --s-8: 64px;
}
```
Cualquier valor nuevo se crea aquí primero. Si un contraste no está anotado, se mide antes de usarlo.

## 3. Tipografía — dos familias, autoalojadas

| Rol | Familia | Pesos | Uso |
|---|---|---|---|
| Titulares | **Fraunces** (OFL) | 600 normal (+ 400 cursiva para frases de personas) | h1, h2, nombres de mascotas en fichas, contadores |
| Interfaz y cuerpo | **Geist** (OFL) | 400, 500, 600 | todo lo demás |

- Archivos woff2 subset latino en `public/fonts/` (`@fontsource/geist-sans` y `@fontsource/fraunces`, copiar solo los woff2 necesarios), `font-display: swap`.
- Fuera: Inter, Fredoka, Syne, Nunito y todo `fonts.googleapis.com`.
- Escala móvil → escritorio: h1 34→52 · h2 26→36 · h3 19→22 · cuerpo 16 · chico 14 · mínimo 13.
- Titulares en Fraunces 600 con `letter-spacing: -.02em`, `line-height: 1.05`. Nunca todo en mayúsculas.
- **Actualizar `CLAUDE.md` §TIPOGRAFÍA y §PALETA** para que digan esto (el CLAUDE.md actual cita Syne/Inter y otros hex que ya no coinciden con el código).

## 4. Componentes

- **Tarjeta:** `--superficie`, `--r-tarjeta`, `--e-tarjeta`. Sin hover que mueva. Si toda la tarjeta es un enlace, el foco se marca con anillo `--marron`.
- **Ficha de mascota (la pieza más importante):** la FOTO manda.
  - Foto arriba, proporción 4:5, `object-fit: cover`, `--r-foto`, `loading="lazy"`, ancho completo de la tarjeta.
  - Chip de estado **sobre la foto** (esquina superior), con su color de §2.
  - Nombre en Fraunces 600, una línea; si no hay nombre real, «Sin nombre» en `--texto-suave` (no «Desconoc…» cortado).
  - Debajo, una sola línea: especie y zona, con elipsis (`text-overflow: ellipsis`). La dirección completa vive en la ficha individual.
  - En carrusel móvil: tarjetas de ~72% del ancho con scroll-snap, no lista con miniatura a la izquierda.
- **Marca de tipo (reemplaza la barra lateral):** un ícono SVG de trazo de 20px dentro de un círculo de 32px con el fondo suave del tipo, a la izquierda del título. Ninguna línea vertical de color.
- **Chips de estado:** pill, texto 13px 600 en el color del estado sobre su fondo suave. Sin mayúsculas espaciadas.
- **Botones:** primario `--marron` con texto blanco; acento `--amarillo` con texto `--marron`; secundario borde `--marron`; WhatsApp `--wa` con ícono. Alto `--toque`, radio `--r-pill`.
- **Campos:** fondo `--hundido`, borde 1px `--linea` que pasa a `--marron` en foco (contraste del borde ≥ 3:1 en foco).
- **Contadores:** sin mayúsculas ni emojis; número en Fraunces 600, etiqueta en Geist 14 `--texto-suave`. En móvil cuadrícula 3×2 que no corta ninguna etiqueta.
- **Banner (viene de la tabla `banners`, lo sube el admin):** no se cambia la imagen. Se presenta contenida: ancho máximo de contenido, `--r-tarjeta`, con su `alt` real. No a sangre.
- **Barra inferior (móvil):** fondo `--superficie`, filete superior `--linea`, íconos SVG de trazo 1.75; activo = ícono y texto `--marron` con un punto `--amarillo` debajo. Nada de barra lateral ni fondo de color.
- **Cabecera:** fondo `--crema` sólido (sin vidrio), logo + nombre en Geist 600, enlaces en Geist 500, CTA «Reportar» en `--amarillo` con texto `--marron`.

## 5. Movimiento

- Ninguna animación al hacer scroll. Ningún hover que desplace.
- Se permite: transición de color/fondo en botones y enlaces (≤150ms).
- `prefers-reduced-motion: reduce` → sin transiciones.

## 6. Aceptación (lo verifica Carlos sin leer código)

Por fase, en `.doc/refresh/capturas/F<n>/`: capturas **antes y después** a **390 y 1280** de las páginas de la fase, con datos reales (`npm run dev` local con `.env`).

Greps que deben dar 0 al cerrar el refresh (sobre `src/`, excluyendo `src/pages/admin/` y `src/pages/api/`):
```
grep -rn "backdrop-filter" src
grep -rn "fonts.googleapis" src
grep -rnE "Fredoka|Syne|Nunito|'Inter'" src
grep -rn "border-left" src           # salvo separadores de tabla justificados por escrito
grep -rnE "#[0-9A-Fa-f]{6}" src/components src/layouts src/pages --include=*.astro   # solo tokens
```
Más: `npm run build` limpio; contraste AA en estados, botones y texto secundario; ningún texto cortado en 375px; touch targets ≥ 44px.
