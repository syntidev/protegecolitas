# CLI-B — REFRESH F4: REPORTAR, INSUMOS, VETERINARIOS, NOTICIAS, ACOPIO (+ ajustes F3 y un bug)
# Modo: [EJECUTA] · Rama: `diseno/refresh` · Diseño: `.doc/refresh/DESIGN_REFRESH.md`
# Auditoría F3 (Claude Web): APROBADA CON AJUSTE → C1. C2 es un bug previo, autorizado explícitamente.

## Skills obligatorias
`frontend-design` · `/impeccable critique` sobre capturas ANTES de las 6 páginas (pegar resumen) · `/impeccable polish` al cerrar.

## Ajustes
- **C1 · Acciones bajo la ficha (`/mascotas`, `/adoptar`, `/reunidos`):** hoy «Compartir» va a lo ancho y el círculo de WhatsApp queda suelto debajo.
  → Una sola fila: WhatsApp (o «Adoptar») como botón principal `--wa` que ocupa el espacio, y «Compartir» como botón cuadrado de 44px con su ícono
  (`aria-label="Compartir"`). En `/reunidos` solo «Compartir historia» a lo ancho.
- **C2 · Bug previo [DEBUG autorizado]:** en `src/pages/mascota/[id].astro`, la consulta filtra `.eq('status', 'publicado')` y las mascotas reunidas
  devuelven a `/mascotas`. Cambiar SOLO esa línea a `.in('status', ['publicado', 'reunido'])`. Ninguna otra consulta.
  En la ficha de una reunida: chip «Reunido», sin botón de WhatsApp (el caso está cerrado y protege el teléfono de la familia), con «Compartir historia».
  Verificar: tocar una ficha en `/reunidos` abre su historia (captura).

## Páginas
- **D1 · `/reportar` (la más importante de F4):** quien reporta está bajo estrés.
  - Primer paso: los dos caminos (perdí / encontré) con el mismo diseño de la home.
  - Campos con el estilo de §4; etiquetas visibles arriba de cada campo (no solo placeholder); errores con `role="alert"` en `--perdido` y texto, no solo color.
  - Zona de foto: recuadro `--hundido` con borde discontinuo `--linea`, ícono de cámara de trazo y texto «Agrega hasta 3 fotos»; miniaturas de lo cargado con botón quitar de 44px.
  - Chips de especie/tamaño como pastillas (igual que los filtros de `/mascotas`). Fuera mayúsculas, emojis de interfaz y degradados.
  - Botón final a lo ancho, `--marron` (perdí) o `--reunido` (encontré). Pasos con indicador sencillo «Paso 2 de 3» si el formulario tiene pasos.
  - NO tocar validaciones, límites de fotos, compresión ni el envío a la API.
- **D2 · `/insumos`:** misma barra de progreso de la home; prioridad como chip (crítico `--perdido`, urgente `--adopcion`, cubierto `--reunido`); «Donar» 44px.
  Si hay datos de donación (pago móvil), en una tarjeta clara con texto real seleccionable.
- **D3 · `/veterinarios`:** lista con iniciales en círculo, nombre, zona, servicios (2 líneas máx.), horario; WhatsApp `--wa` 44px. Chip «Gratuito» en `--reunido`.
  Formulario de registro de veterinario con el estilo de campos de §4.
- **D4 · `/noticias` y `/noticia/[slug]`:** lista con la marca de tipo en círculo (como la home), título 2 líneas, fecha en Geist.
  Artículo: h1 en Fraunces, cuerpo Geist 17px, interlínea 1.6, medida máx. 68ch, enlaces subrayados `--marron`. El contenido no se edita.
- **D5 · `/acopio`:** centros agrupados por estado con su nombre como h2; cada centro en una tarjeta con dirección y botón de llamar/WhatsApp 44px si hay teléfono.

## NO TOCAR
Consultas (salvo C2) · `src/pages/api/**` · `src/lib/**` · admin · validaciones y envío de `/reportar` · textos de contenido (voseo: tarea aparte).

## Aceptación (verificable por Carlos)
1. Capturas antes/después a 390 y 1280 de las 6 páginas, más: ficha de una reunida abierta desde `/reunidos`, y un error de validación visible en `/reportar` → `.doc/refresh/capturas/F4/`.
2. `/reportar`: enviar NO (no crear reportes reales); sí recorrer los pasos y mostrar un error de validación (captura).
3. `grep -rnE "#[0-9A-Fa-f]{6}|#25D366" src/pages/reportar.astro src/pages/insumos.astro src/pages/veterinarios.astro src/pages/noticias.astro src/pages/acopio.astro "src/pages/noticia/[slug].astro"` → 0.
4. `grep -rn "text-transform: uppercase" src/pages src/layouts src/components` → 0 (salvo admin).
5. `npm run build` limpio.

## Commit (sin merge, sin deploy)
```bash
git add src/pages/reportar.astro src/pages/insumos.astro src/pages/veterinarios.astro src/pages/noticias.astro src/pages/acopio.astro "src/pages/noticia/[slug].astro" "src/pages/mascota/[id].astro" src/pages/mascotas.astro src/pages/adoptar.astro src/pages/reunidos.astro src/components/FichaMascota.astro src/styles/tokens.css src/styles/global.css .doc/refresh/capturas/F4
git commit -m "feat(refresh): F4 reportar, insumos, veterinarios, noticias y acopio; fix ficha de reunidos

- Modificado: 6 páginas → diseño del refresh (formularios, listas, artículo)
- Modificado: fichas → acciones en una fila
- Fix: mascota/[id] acepta estado reunido (antes devolvía a /mascotas); sin WhatsApp en casos cerrados
- Verificado: greps en 0, build limpio, capturas 390/1280

🤖 Agente: CLI-B | Fase: REFRESH F4 | Fecha: AAAA-MM-DD"
git push origin diseno/refresh && git log --oneline -3
```
