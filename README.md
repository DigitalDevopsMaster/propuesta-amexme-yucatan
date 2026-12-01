# Propuesta digital · AMEXME Capítulo Yucatán

- `index.html` — propuesta comercial (diagnóstico, planes, servicios, fases).
- `temas/index.html` — selector de temas y planes.
- `temas/{institucional,editorial,comunidad}/` — maquetas: inicio y directorio (con ficha por socia vía `?socia=`).
- `temas/socias.html` — área de asociadas (Plan 2 y 3).
- `temas/eventos.html` — calendario de eventos (Plan 3).
- `temas/compartido/` — marca, capa semántica, base, datos, padrón de muestra y comportamiento.
- `herramientas/armar.py` — genera las páginas de los temas a partir de partes comunes.
- `PLACEHOLDERS.md` — lista de datos provisionales.

## Reglas

- CSS clásico con flexbox. Sin Tailwind.
- El único archivo con colores es `temas/compartido/marca.css`; todo lo demás usa variables `--color-*`.
- Ningún dato fijo en el HTML: todo sale de `datos.js` / `socias.js`; las cifras se calculan.
- Modos claro, oscuro y alto contraste; verificar contraste con `?verificar=1`.
- En cualquier maqueta: `?plan=1|2|3` y `?m=claro|oscuro|contraste`.

## Regenerar y ver en local

    python3 herramientas/armar.py
    python3 -m http.server 8080   # abrir http://localhost:8080
