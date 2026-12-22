# Web de Reflejar

Sitio de Reflejar (https://somosreflej.ar) en una sola página estática.

## Arquitectura

- **HTML plano**: todo el contenido vive en `index.html` y `nosotros.html`. Sin build, sin templating ni generador: se edita el HTML a mano.
- **Estilos**: Bootstrap 5 copiado en el repo (`css/bootstrap.min.css`) más `css/custom.css`, que concentra los ajustes propios (portada, fondos por sección, tipografías de marca, fotos del equipo).
- **JS**: `js/bootstrap.bundle.min.js` y un script inline al final de la página que mezcla el orden de las tarjetas del equipo dentro de cada fila en cada carga.
- **Dependencias externas (CDN)**: Font Awesome 6.3 (íconos), animate.css 4.1.1 (animaciones de entrada), Google Fonts (Lora con itálica y Titillium Web 900) y Google Analytics.
- **Imágenes**: `assets/` (logotipo, isotipo, favicon y las ondas de la portada) y `assets/img/` (equipo, proyectos, alianzas), todas en PNG.
- **Contenedor**: `Dockerfile` sobre nginx con `nginx.conf` como configuración del sitio, y `docker-compose.yml` para servir la página localmente en el puerto 3000.

## Secciones

- `#inicio` — portada (css/hero.css y js/hero.js)
- `#que-hacemos` — qué hace Reflejar: servicios y ejes de trabajo
- `#proyectos` — siete placas verticales, una por proyecto
- `#alianzas` — logos de las organizaciones con las que trabaja
- `#equipo` — seis tarjetas, tres por fila
- `#contacto` — botón al formulario de contacto

Página aparte: `nosotros.html` — visión, misión y valores (pestaña «Nosotros» del menú).

## Estructura

```
index.html            home: marcado y contenido
nosotros.html         visión, misión y valores
css/                  bootstrap.min.css + custom.css
js/                   bootstrap.bundle.min.js
assets/               logos, favicon, ondas y tramas de la portada
assets/img/equipo/    fotos del equipo (292x292, escala de grises)
assets/img/proyectos/ placas de proyectos (560x720)
assets/img/alianzas/  logos de alianzas (340x120, fondo transparente)
Dockerfile
docker-compose.yml
nginx.conf
```

## Contacto

somosreflejar@gmail.com
