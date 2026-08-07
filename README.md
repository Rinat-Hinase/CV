# CV — Leonardo Espinoza Mares

CV personal en HTML/CSS, maquetado a A4 exacto (210 × 297 mm) y exportable a PDF o PNG
desde el propio navegador. Sin build, sin dependencias de npm, sin conexión a internet.

## Uso

```bash
node server.js
# abre http://localhost:3000
```

Se puede abrir `cv-leonardo.html` directamente con doble clic, pero es mejor usar el
servidor: al abrirlo como `file://` el navegador bloquea la carga de las fuentes locales
y la exportación a PNG falla por seguridad (canvas contaminado).

Si el puerto 3000 está ocupado: `PORT=3001 node server.js`

## Exportar

| Botón | Qué hace | Cuándo usarlo |
|-------|----------|---------------|
| **PDF** | Abre el diálogo de impresión (`Ctrl+P`) → «Guardar como PDF» | Para postularte. El texto queda vectorial y seleccionable, que es lo que necesitan los filtros ATS para leer el CV. |
| **PNG** | Descarga una imagen a 3x (2382 × 3369 px) | Para LinkedIn, WhatsApp o cualquier sitio donde solo se pueda subir imagen. `Ctrl+I` |

> Un PDF hecho a partir de una imagen **no lo lee un ATS**. Para enviar el CV a una
> empresa usa siempre el botón PDF, no el PNG.

En el diálogo de impresión, deja los márgenes en «Ninguno» y activa «Gráficos de fondo»
para que el sidebar oscuro salga con color.

## Estructura

```
cv-leonardo.html          Página del CV
css/styles.css            Diseño, reglas de impresión y de exportación PNG
css/vendor/inter/         Fuente Inter (subset latin), servida en local
css/vendor/fontawesome/   Iconos Font Awesome 6.5.1 Free, servidos en local
js/export.js              Botones de PDF y PNG
js/vendor/html2canvas.js  html2canvas 1.4.1 (MIT), para el PNG
img/profile.jpg           Foto de perfil (600 × 600)
server.js                 Servidor estático de desarrollo
cv-leonardo-content.md    Contenido completo — la fuente de verdad al editar el CV
info.md                   Versión resumida del contenido
```

## Editar el contenido

El HTML es la versión que se imprime; `cv-leonardo-content.md` es el contenido largo del
que se recorta. Si cambias uno, cambia el otro, o acabarás con dos versiones que se
contradicen en una entrevista.

**Ojo con el espacio:** el CV es de una sola página y `.cv-container` tiene
`overflow: hidden`. Si añades contenido de más, **se corta sin avisar**. Después de
editar, revisa que no se haya perdido nada al final del sidebar o de la columna derecha.

## Por qué todo está en local

Las fuentes e iconos estaban antes en CDN (Google Fonts y cdnjs). Eso significaba que sin
internet el CV se imprimía con la tipografía de respaldo y **sin ningún icono** — justo
en el peor momento. Ahora todo se sirve desde el repo.

## Licencias de terceros

- [html2canvas](https://html2canvas.hertzen.com/) 1.4.1 — MIT
- [Font Awesome Free](https://fontawesome.com/) 6.5.1 — iconos CC BY 4.0, fuentes SIL OFL 1.1, código MIT
- [Inter](https://rsms.me/inter/) — SIL Open Font License 1.1
