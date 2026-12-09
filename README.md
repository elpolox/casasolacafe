# Casasola Café & Brunch

Sitio estático del café y brunch en el centro de Cabo San Lucas. El español es el idioma principal. El inglés vive en `/en/`.

Hecho con [Astro](https://astro.build). La salida es HTML estático en `dist/`. Hoy se publica en GitHub Pages. `vercel.json` sigue listo si más adelante se mueve a Vercel.

## Desarrollo

```bash
npm install
npm run dev
```

El sitio queda en `http://localhost:4321/casasolacafe/`.

```bash
npm run build
npm run preview
npm run check:dist
```

## Qué está publicado, y qué no

Los textos de la casa, la dirección, las reseñas, los reconocimientos y las formas de pago salen del sitio anterior. Teléfono, correos, domingo cerrado y la ficha de Tripadvisor los dio el dueño.

- Dirección: Miguel Hidalgo SN entre 20 de Noviembre y Revolución de 1910, Col. Centro, C.P. 23450, Cabo San Lucas, B.C.S.
- El código postal aparece en el mapa que venía con el sitio actual.
- Teléfono y WhatsApp: 624 143 4616 (`tel:+526241434616`, `https://wa.me/526241434616`).
- Correos: casasolacafe@gmail.com y hola@casasolacafe.com.
- Horario: cocina y barra de cafés, lunes a sábado, 7:30 AM a 13:30. Domingo cerrado.
- Menús: `public/menus/MENUCCAESP010626.pdf` y `public/menus/MENUCCAENG010626.pdf`.
- El ID de analítica del sitio anterior es `G-HLQHMR081Q`. No se carga solo. Si se quiere volver a usar, se puede añadir el script en `src/layouts/Base.astro`.

## Añadir una nota a la bitácora

Crea un archivo Markdown en `src/content/blog/es/` y, si hay versión en inglés, otro en `src/content/blog/en/`. Los dos deben compartir `translationKey`.

```markdown
---
title: "Título de la nota"
description: "Una o dos frases para la tarjeta y para los buscadores."
pubDate: 2026-12-08
lang: es
slug: titulo-de-la-nota
tags:
  - origenes
translationKey: clave-estable
cover: a-cozy
draft: false
---

El primer párrafo abre la nota.
```

Campos:

- `slug` es la URL: `/blog/titulo-de-la-nota/`.
- `tags` usan claves estables: `origenes`, `preparacion`, `mexico`, `cultura`, `maridaje`, `brunch`. Las etiquetas visibles están en `src/i18n/ui.ts`. Una clave nueva se muestra tal cual hasta que se traduzca ahí.
- `cover` es el `id` de una foto en `src/data/gallery.ts`.
- `draft: true` oculta la nota del índice, de las páginas y del RSS.
- El RSS en español queda en `/rss.xml`.

## Fotos

La galería deja fuera las referencias `*_ref*` y los 9:16 que solo repetían otra toma. Un 9:16 con un encuadre distinto, como los del clamato, sí entra: en `src/data/gallery.ts` usa `layout: "story"`. El logo de `public/brand/` no se modifica.

Para añadir una foto: copia el archivo a `src/assets/gallery/`, importa esa imagen en `src/data/gallery.ts` y agrega un objeto con `id`, textos en español e inglés, `moods` y `layout` (`wide`, `tall`, `regular` o `story`). Si debe salir en el inicio, incluye el `id` en `homeGalleryIds`. El build genera WebP a 720 y hasta 1280 px. Una categoría nueva también se anota en `src/i18n/ui.ts` y en la lista de filtros de `GalleryGrid.astro`.

## Despliegue

En GitHub Pages el sitio vive en `https://elpolox.github.io/casasolacafe/`. El workflow `.github/workflows/deploy.yml` lo construye con la acción oficial de Astro y lo publica con `actions/deploy-pages`. En `astro.config.mjs`, `site` es `https://elpolox.github.io` y `base` es `/casasolacafe`. Los enlaces, las fotos, la bitácora, `/en/`, el RSS y el favicon salen de esa base.

### Dominio casasolacafe.com

Cuando el dominio apunte aquí:

1. En el DNS, crea los registros que pide GitHub Pages para `casasolacafe.com`.
2. En el repositorio, Settings → Pages → Custom domain: `casasolacafe.com`.
3. Añade `public/CNAME` con una sola línea: `casasolacafe.com`.
4. En `astro.config.mjs`, pon `site: 'https://casasolacafe.com'` y quita `base`. No hace falta reescribir los enlaces: se arman con la base en el build.
5. Vuelve a publicar. El sitio queda en la raíz del dominio, sin `/casasolacafe`.

En Vercel, si se usa en vez de Pages: importa el repositorio, deja el comando `npm run build` y el directorio `dist/`. Ahí también hay que quitar `base` y poner `site` en el dominio final. `vercel.json` ya apunta a Astro.
