# CLI-B — REFRESH F3: MASCOTAS, FICHA, REUNIDOS, ADOPTAR (+ ajustes de la auditoría F2)
# Modo: [EJECUTA] · Rama: `diseno/refresh` · Diseño: `.doc/refresh/DESIGN_REFRESH.md`
# Auditoría F2 (Claude Web): APROBADA CON AJUSTE → ajustes B1–B3.

## Skills obligatorias
`frontend-design` · `/impeccable critique` sobre las capturas ANTES de las 4 páginas (pegar resumen) · `/impeccable polish` al cerrar.

## Ajustes de F2
- **B1 · Ficha sin foto:** cuando `foto_url` es nulo o falla la carga, mostrar un reemplazo 4:5: fondo `--hundido` con una huella SVG de trazo
  (`--texto-suave`, 48px) centrada. Nunca un recuadro vacío. Aplica en la home y en todas las páginas de F3.
- **B2 · «Reportar» en móvil:** por debajo de 760px se oculta el botón de la cabecera (queda el del centro de la barra inferior).
- **B3 · Crédito del pie:** «SyntiDev» → «SYNTIdev».

## Componente único de ficha
Las fichas se repiten en home, mascotas, reunidos y adoptar → extraer **un** componente `src/components/FichaMascota.astro`
(props: `id`, `nombre`, `especie`, `zona`, `foto`, `estado`) con el diseño ya aprobado en la home (foto 4:5 `cover`, chip sobre la foto,
nombre en Fraunces, «Especie, zona» en 1 línea, toda la tarjeta es el enlace, reemplazo B1). La home pasa a usarlo sin cambiar su aspecto.
Borrar el `PetCard.astro` viejo si nada lo usa (verificar con grep).

## Páginas
- **P1 · `/mascotas`:** cuadrícula de fichas (2 columnas a 390, 3 a 768, 4 a 1280). Buscador con el estilo de campo de §4.
  Filtros como pastillas (estado y especie): activa = `--marron` con texto blanco; inactiva = borde `--linea`. Sin mayúsculas. Paginación con botones de 44px.
  Estado vacío: frase + botón «Reportar», no una caja vacía.
- **P2 · `/mascota/[id]` (ficha individual):**
  - Foto principal **completa** (`object-fit: contain`) sobre fondo `--hundido`, alto máx. 70vh, para que se lean los afiches. Si hay más de una foto, miniaturas de 64px debajo.
  - Chip de estado, nombre en Fraunces (h1), y los datos como lista de definiciones limpia (etiqueta `--texto-suave`, valor `--texto`), sin tabla con bordes en cada fila.
  - Botón WhatsApp `--wa` a lo ancho; «Compartir» secundario. Fuera `#25D366`.
- **P3 · `/reunidos`:** es la página de la esperanza. Fichas con chip «Reunido» (`--reunido`). Si el contenido trae una frase de la familia, va en Fraunces cursiva.
  Encabezado con el número de reunidos en Fraunces grande. Nada de confeti ni emojis de interfaz.
- **P4 · `/adoptar`:** misma ficha con chip «En adopción» (`--adopcion`). Si hay formulario o pasos, los campos con el estilo de §4.

## NO TOCAR
Consultas, filtros y paginación del lado del servidor (solo su aspecto) · `src/pages/api/**` · `src/lib/**` · admin · textos de contenido (voseo aparte).

## Aceptación (verificable por Carlos)
1. Capturas antes/después a 390 y 1280 de `/mascotas`, una `/mascota/[id]` con afiche y una sin foto, `/reunidos`, `/adoptar` → `.doc/refresh/capturas/F3/`.
2. En la ficha individual de un afiche se lee el teléfono del afiche completo (captura).
3. `grep -nE "#[0-9A-Fa-f]{6}|#25D366" src/pages/mascotas.astro "src/pages/mascota/[id].astro" src/pages/reunidos.astro src/pages/adoptar.astro src/components/FichaMascota.astro` → 0.
4. `grep -rn "SyntiDev" src` → 0. Ninguna ficha vacía en blanco (captura del reemplazo B1).
5. `npm run build` limpio; búsqueda, filtros, paginación y botones de WhatsApp funcionan igual que antes.

## Commit (sin merge, sin deploy)
```bash
git add src/components/FichaMascota.astro src/pages/index.astro src/pages/mascotas.astro "src/pages/mascota/[id].astro" src/pages/reunidos.astro src/pages/adoptar.astro src/layouts/Base.astro src/styles/tokens.css src/styles/global.css .doc/refresh/capturas/F3
git commit -m "feat(refresh): F3 mascotas, ficha, reunidos y adoptar con un solo componente de ficha

- Creado: FichaMascota.astro → ficha única con reemplazo sin foto
- Modificado: mascotas, mascota/[id], reunidos, adoptar → diseño del refresh; foto completa en la ficha individual
- Modificado: Base.astro → «Reportar» de cabecera oculto en móvil; crédito SYNTIdev
- Verificado: greps en 0, build limpio, capturas 390/1280

🤖 Agente: CLI-B | Fase: REFRESH F3 | Fecha: AAAA-MM-DD"
git push origin diseno/refresh && git log --oneline -3
```
