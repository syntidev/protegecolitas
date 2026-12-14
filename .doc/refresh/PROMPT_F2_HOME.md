# CLI-B — REFRESH F2: HOME (+ ajustes de la auditoría F1)
# Modo: [EJECUTA] · Rama: `diseno/refresh` · Diseño: `.doc/refresh/DESIGN_REFRESH.md`
# Auditoría F1 (Claude Web): APROBADA CON AJUSTE → los ajustes son A1 y A2 de abajo.

## Skills obligatorias
1. `frontend-design` · 2. `/impeccable critique` sobre `.doc/refresh/capturas/F1/despues/home-*.png` (pegar resumen) ·
3. al cerrar `/impeccable polish` sobre la home. Vetadas las mismas de F1.

## Ajustes de F1
- **A1 · Barra inferior móvil (P1):** hoy 8 ítems con scroll horizontal; Insumos se corta y Noticias/Acopio quedan ocultas.
  → **5 ítems fijos, sin scroll**, cada uno `flex: 1`: Inicio · Mascotas · **Reportar** (centro, círculo `--amarillo` con ícono `--marron`, 48px) · Reunidos · **Más**.
  «Más» es un `<details>` (sin JS) que abre una hoja desde abajo con: Adoptar, Veterinarios, Insumos, Noticias, Acopio (enlaces de 48px de alto).
  Verificar a 320 y 375: ningún texto cortado, `scrollWidth === clientWidth` en la barra.
- **A2 · Pie público:** quitar el enlace «Admin» del pie (la ruta `/admin` sigue existiendo; solo deja de anunciarse).

## Home (`src/pages/index.astro` — solo marcado y estilos; las consultas a Supabase NO se tocan)
- **H1 · Orden en móvil:** primero lo que la página es: título «Cada colita tiene familia», bajada y los dos caminos.
  Después contadores, después el banner. En escritorio el mismo orden.
- **H2 · Los dos caminos:** dos tarjetas blancas iguales (`--superficie`, `--e-tarjeta`), cada una con un ícono en círculo de 56px
  (perdí: fondo `--perdido-fondo`, trazo `--perdido`; encontré: fondo `--reunido-fondo`, trazo `--reunido`), título en Fraunces,
  botón a lo ancho (perdí: `--marron`; encontré: `--reunido`). Fuera los fondos tintados y los bordes de color de toda la tarjeta.
- **H3 · Fichas de mascotas («¿La has visto?» y «Encontradas»):** según DESIGN_REFRESH §4 «Ficha de mascota».
  Móvil: carrusel horizontal con scroll-snap, tarjetas de ~72% del ancho, foto 4:5 arriba con el chip de estado sobre la foto,
  nombre en Fraunces (1 línea), «Gato, Caraballeda…» en 1 línea con elipsis. Toda la tarjeta es el enlace al caso
  (`aria-label="Ver el caso de {nombre}"`). Escritorio: cuadrícula de 3 columnas.
  Si no hay nombre real («Desconocido», «Sin nombre», «Hembra (nombre desconocido)»), mostrar «Sin nombre» en `--texto-suave`.
  Fuera el texto «Ver caso →» repetido.
- **H4 · Chips de estado:** sin mayúsculas: «Perdido», «Encontrado», «Reunido», «En adopción» (texto de interfaz, no de contenido).
- **H5 · Enlaces «Ver todas →» / «Ver todo →»:** sin flecha de texto; si hace falta, chevron SVG de 16px.
- **H6 · Insumos:** barra de progreso de 8px con `--r-pill`; color por tramo con los tokens (ya mapeados en F1); «Donar» como botón de 44px.
- **H7 · Veterinarios:** iniciales en círculo `--hundido` con texto `--marron`; botón WhatsApp `--wa` de 44px con su ícono. Fuera `#25D366`.
- **H8 · Actualizaciones (noticias):** fuera la barra lateral de color (si `LiveFeed` o su equivalente en `index.astro` la usa).
  Marca de tipo según DESIGN_REFRESH §4 (ícono en círculo). Título en 2 líneas máx (`line-clamp`), extracto en 3. Fecha en Geist, sin mayúsculas.
- **H9 · Hex sueltos de `index.astro`** → tokens (los que no existan, crearlos en `tokens.css` primero).

## NO TOCAR
Consultas y lógica del frontmatter · `src/pages/api/**` · `src/lib/**` · admin · textos de contenido (el voseo va en tarea aparte) · otras páginas (F3/F4).

## Aceptación (verificable por Carlos)
1. Capturas antes/después a 320, 390 y 1280 de `/` → `.doc/refresh/capturas/F2/`.
2. A 390: el primer pantallazo muestra el título y los dos botones (sin hacer scroll).
3. Barra inferior: 5 ítems visibles a 320 sin cortes; «Más» abre y lista las 5 secciones; captura de «Más» abierto.
4. `grep -nE "#[0-9A-Fa-f]{6}" src/pages/index.astro` → 0 · `grep -n "border-left" src/pages/index.astro src/components/home/LiveFeed.astro` → 0 · `grep -n "/admin" src/layouts/Base.astro` → 0.
5. `npm run build` limpio; las fichas abren su caso; contadores con los mismos números que `main`.

## Commit (sin merge, sin deploy)
```bash
git add src/pages/index.astro src/layouts/Base.astro src/styles/tokens.css src/styles/global.css src/components/home/LiveFeed.astro .doc/refresh/capturas/F2
git commit -m "feat(refresh): F2 home — orden, fichas foto primero, barra inferior de 5 y ajustes de F1

- Modificado: Base.astro → barra inferior de 5 ítems con «Más»; pie sin enlace a admin
- Modificado: index.astro → orden móvil, caminos, fichas, chips, insumos, vets y noticias sin barra lateral
- Verificado: greps en 0, build limpio, capturas 320/390/1280

🤖 Agente: CLI-B | Fase: REFRESH F2 | Fecha: AAAA-MM-DD"
git push origin diseno/refresh && git log --oneline -3
```
