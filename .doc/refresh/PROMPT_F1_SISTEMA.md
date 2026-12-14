# CLI-B — REFRESH F1: SISTEMA VISUAL
# Modo: [EJECUTA] · Rama: `diseno/refresh` (ya existe en origin, contiene este documento)
# Diseño: `.doc/refresh/DESIGN_REFRESH.md` — LEERLO COMPLETO ANTES DE TOCAR NADA

## Skills obligatorias (en orden)
1. `frontend-design` — leer las reglas anti-plantilla.
2. `/impeccable critique` sobre las capturas ANTES (paso 0) → pegar el resumen en el reporte.
3. Al terminar: `/impeccable polish` y `emil-design-eng` solo sobre lo tocado en F1.
Vetadas: gpt-taste, full-output-enforcement, cualquier skill que pida GSAP, Tailwind o temas prediseñados.

## Paso 0 — Evidencia ANTES
`npm run dev` con el `.env` local. Capturas reales a 390 y 1280 de `/`, `/mascotas`, una `/mascota/[id]` y `/reportar`
→ `.doc/refresh/capturas/F1/antes/`.

## Alcance F1 (sistema; las páginas se rediseñan en F2–F4)
- **F1.1 Tokens:** crear `src/styles/tokens.css` con §2 de DESIGN_REFRESH, importarlo antes de `global.css`.
- **F1.2 Fuentes:** autoalojar Geist (400/500/600) y Fraunces (600 + 400 cursiva) en `public/fonts/` (woff2 latino, `font-display: swap`).
  Quitar TODO `fonts.googleapis.com` / `fonts.gstatic.com` de layouts, `index.astro` y admin (solo el `<link>` de fuentes del admin, nada más del admin).
- **F1.3 `global.css` sin rasgos de IA:** redefinir las clases existentes para que todo el sitio cambie de una vez sin tocar páginas:
  `.glass-card` → tarjeta sólida (§4), sin `backdrop-filter`, sin hover que mueva · `.input-glass` → campo de §4 ·
  `.btn-primary`, `.btn-secondary`, `.btn-wa` → botones de §4 · `body` → `--crema` plano, Geist, color `--texto` ·
  titulares `h1,h2,h3` → Fraunces 600. Borrar `--bg`, `--card-blur` y demás variables del vidrio.
- **F1.4 Un solo layout:** `index.astro` pasa a usar `Base.astro` (hoy arma su propio `<html>` y `BaseLayout.astro`).
  Mover a `Base.astro` lo que `index.astro` necesite en `<head>` (meta OG de la home vía props). Borrar `BaseLayout.astro` y `Layout.astro` (legado sin uso; verificar con grep antes).
- **F1.5 Cabecera, barra inferior y pie** en `Base.astro` según §4. Íconos SVG inline de trazo (sin Phosphor CDN, sin emojis).
- **F1.6 `CLAUDE.md`:** actualizar §PALETA y §TIPOGRAFÍA a lo de DESIGN_REFRESH (no tocar el resto del archivo).

## NO TOCAR
`src/pages/api/**` · `src/lib/**` · lógica de `src/pages/admin/**` · consultas a Supabase · validaciones · textos de contenido
(el voseo «Reportá/Ayudá» se corrige en una tarea aparte, no en F1) · `.env`.

## Aceptación (verificable por Carlos)
1. Capturas DESPUÉS a 390 y 1280 de las 4 páginas → `.doc/refresh/capturas/F1/despues/`. Se ven: fondo crema plano, tarjetas sólidas, Fraunces en titulares, sin vidrio.
2. `grep -rn "backdrop-filter" src` → 0 · `grep -rn "fonts.googleapis" src` → 0 · `grep -rnE "Fredoka|Syne|Nunito" src` → 0.
3. Red: al cargar `/`, ninguna petición a `fonts.googleapis.com` ni `fonts.gstatic.com` (pegar la lista de dominios de la pestaña Red).
4. `npm run build` limpio. Las 4 páginas funcionan igual que antes (reportar abre su formulario, fichas abren).
5. Reporte con: `git rev-parse --short HEAD`, archivos tocados, resultado de los greps, resumen de `/impeccable critique`.

## Commit (sin merge, sin deploy)
```bash
git add src/styles/tokens.css src/styles/global.css src/layouts/Base.astro src/pages/index.astro public/fonts CLAUDE.md .doc/refresh/capturas/F1
git rm src/layouts/BaseLayout.astro src/layouts/Layout.astro
git commit -m "feat(refresh): F1 sistema visual — tokens, fuentes propias, layout único, sin vidrio

- Creado: src/styles/tokens.css → paleta, estados, forma y espacio
- Modificado: global.css → clases existentes sin glassmorphism ni degradado
- Modificado: Base.astro → cabecera, barra inferior y pie; index.astro usa Base
- Eliminado: BaseLayout.astro, Layout.astro (legado)
- Modificado: CLAUDE.md → paleta y tipografía del refresh
- Verificado: greps en 0, build limpio, capturas 390/1280 antes y después

🤖 Agente: CLI-B | Fase: REFRESH F1 | Fecha: AAAA-MM-DD"
git push origin diseno/refresh
git log --oneline -3
```
