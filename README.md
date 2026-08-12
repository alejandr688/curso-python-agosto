# Landing page: Curso de Análisis de Datos Desde Cero

Página web estática para vender el curso por WhatsApp. No requiere Node, npm ni proceso de compilación.

## Cómo abrirla

Abre `index.html` directamente en tu navegador.

## Estructura

```text
.
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── main.js
└── public/
    ├── docs/
    │   └── Curso_Analisis_de_Datos_Desde_Cero_FINAL.pdf
    └── images/
        └── curso/
            ├── data-pro-academy-logo.png
            ├── data-pro-academy-banner.png
            ├── hero-data-analytics-v2.png
            ├── curso-infografia-principal.png
            ├── curso-infografia-morada.png
            ├── curso-ficha-clara.png
            ├── curso-promo-oscura.png
            ├── curso-ficha-azul.png
            └── ejemplos/
                ├── dashboard-excel.svg
                ├── consulta-sql.svg
                ├── dashboard-powerbi.svg
                ├── python-pandas.svg
                ├── grafica-python.svg
                ├── proyecto-final.svg
                ├── excel-tabla-dinamica.svg
                ├── sql-resultados.svg
                ├── powerbi-powerquery.svg
                └── python-graficas.svg
```

## Dónde cambiar las capturas

La imagen principal del hero está en:

```text
public/images/curso/hero-data-analytics-v2.png
```

Si quieres reemplazar esa imagen principal, conserva el mismo nombre o cambia la ruta en `index.html`.

Las tarjetas de ejemplos y galería se controlan desde `assets/js/main.js`, en el arreglo `captureItems`.

Para reemplazar una captura:

1. Guarda tu imagen real dentro de `public/images/curso/ejemplos/`.
2. Reemplaza el archivo existente con el mismo nombre, o cambia la ruta `image` en `captureItems`.
3. Mantén formatos horizontales, idealmente 16:10 o 16:9.
4. Si puedes exportar en WebP, usa WebP para mejorar la velocidad y actualiza la ruta en `captureItems`.

Nombres recomendados para capturas reales:

```text
public/images/curso/ejemplos/dashboard-excel.webp
public/images/curso/ejemplos/excel-tabla-dinamica.webp
public/images/curso/ejemplos/consulta-sql.webp
public/images/curso/ejemplos/sql-resultados.webp
public/images/curso/ejemplos/dashboard-powerbi.webp
public/images/curso/ejemplos/powerbi-powerquery.webp
public/images/curso/ejemplos/python-pandas.webp
public/images/curso/ejemplos/python-graficas.webp
public/images/curso/ejemplos/proyecto-final.webp
```

## WhatsApp

El enlace y mensaje automático están centralizados en `assets/js/main.js`:

```js
const whatsappMessage =
  "Hola, quiero información para inscribirme al Curso de Análisis de Datos Desde Cero de $349 MXN.";
```

El número usado es `+52 55 2573 4814`.

## Temario descargable

El PDF del temario completo está en:

```text
public/docs/Curso_Analisis_de_Datos_Desde_Cero_FINAL.pdf
```

La página tiene botones de descarga en el hero y en la sección `Temario`. Para reemplazar el archivo, conserva el mismo nombre o actualiza la ruta en `index.html`.

## Publicación

Sube todo el contenido de esta carpeta a tu hosting conservando la misma estructura. Deben quedar juntos `index.html`, `assets/` y `public/`.

Opciones comunes:

- Netlify: arrastra la carpeta completa al panel de despliegue.
- Vercel: importa la carpeta como proyecto estático.
- GitHub Pages: sube los archivos al repositorio y activa Pages desde la rama principal.
- Hosting tradicional: copia todos los archivos por FTP o administrador de archivos.
