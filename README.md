# Estefi & Pepe · Invitación de boda

Web estática responsive preparada para GitHub Pages (sin build ni dependencias).

## Antes de publicar

Edita `config.js` y sustituye `formUrl` por el enlace público de Google Forms y `mapsUrl` por el enlace de Google Maps al lugar exacto. Los botones muestran un aviso mientras los enlaces estén pendientes.

## Invitaciones personalizadas

Usa el parámetro `?para=` para saludar a cada invitado. Ejemplo: `?para=Ana%20y%20Luis`.

## Activar GitHub Pages

1. Abre **Settings → Pages**.
2. En **Build and deployment**, elige **Deploy from a branch**.
3. Selecciona la rama **main** y la carpeta **/(root)**.
4. Guarda. GitHub publicará la web en unos minutos.

No necesita Node, npm ni proceso de compilación: `index.html` está en la raíz.

## Pendiente antes del lanzamiento

- URL real de Google Maps y Google Forms en `config.js`.
- Fecha y nombre del lugar, si queréis mostrarlos expresamente.
- Revisar la fotografía de portada y sustituirla si preferís una imagen propia.

## Archivos

- `index.html`: contenido.
- `styles.css`: diseño adaptable.
- `config.js`: enlaces configurables.
- `script.js`: botones y personalización por invitado.
