# Mundo Fiesta — Salón de Eventos Infantiles

Sitio estático (HTML + CSS + JS puro), listo para GitHub Pages.

## Cómo publicarlo en GitHub Pages
1. Subí todo el contenido de esta carpeta a un repositorio de GitHub.
2. Andá a **Settings → Pages**.
3. En "Branch", elegí `main` (o `master`) y la carpeta `/root`.
4. Guardá. En unos minutos tu sitio estará disponible en `https://tu-usuario.github.io/tu-repositorio/`.

## Estructura de archivos
```
├── index.html        (Inicio)
├── nosotros.html      (Historia, misión y visión)
├── ofertas.html       (Combos y promociones)
├── servicios.html     (Grilla de servicios)
├── ubicacion.html     (Mapa y galería de fachada)
├── contacto.html      (Formulario y redes sociales)
├── css/style.css
├── js/main.js
└── images/            ← Colocá aquí tus fotos con estos nombres exactos
```

## Imágenes que debés agregar en /images
Todas las imágenes se referencian de forma local. Colocá tus fotos reales en la carpeta `images/` respetando exactamente estos nombres de archivo (formato .jpg o cambiá la extensión en el HTML si usás .png/.webp):

- banner-principal-ninos-festejando.jpg
- favicon-icono-globo.png (ícono pequeño cuadrado, 32x32 o 64x64 px)
- carrusel-salon-1-salon-principal.jpg
- carrusel-salon-2-area-de-juegos.jpg
- carrusel-salon-3-mesas-decoradas.jpg
- carrusel-salon-4-castillo-inflable.jpg
- carrusel-salon-5-pista-de-baile.jpg
- carrusel-servicios-1-animadores-infantiles.jpg
- carrusel-servicios-2-catering-infantil.jpg
- carrusel-servicios-3-decoracion-tematica.jpg
- carrusel-servicios-4-fotografia-y-filmacion.jpg
- carrusel-servicios-5-torta-cumpleanos.jpg
- nosotros-fundadores-del-salon.jpg
- oferta-combo-basico-mesa-dulce.jpg
- oferta-combo-premium-salon-decorado.jpg
- oferta-cumpleanos-tematico-superheroes.jpg
- oferta-combo-vip-castillo-inflable.jpg
- servicios-galeria-1-animador-con-disfraz.jpg
- servicios-galeria-2-mesa-catering-dulce.jpg
- servicios-galeria-3-decoracion-arco-de-globos.jpg
- servicios-galeria-4-fotografo-tomando-fotos.jpg
- ubicacion-croquis-mapa-de-referencia.jpg
- ubicacion-fachada-principal-del-salon.jpg
- ubicacion-entrada-y-estacionamiento.jpg
- ubicacion-calle-y-alrededores.jpg
- ubicacion-cartel-luminoso-nocturno.jpg

## Datos de ejemplo a personalizar
Buscá y reemplazá en los archivos HTML:
- Número de WhatsApp: `50000000000` (aparece en el botón flotante y en contacto/ubicación).
- Dirección: "Av. Siempre Viva 742".
- Enlaces de redes sociales (Facebook, Instagram, TikTok) en `contacto.html`.

## Notas técnicas
- Los carruseles funcionan con JavaScript puro (`js/main.js`), son infinitos y automáticos, con controles manuales, indicadores y pausa al pasar el mouse.
- El menú es completamente responsivo, con botón hamburguesa en pantallas angostas.
- El formulario de contacto es una demostración visual (no envía datos a un servidor). Para que funcione de verdad, podés conectarlo a un servicio como Formspree, EmailJS o tu propio backend.
