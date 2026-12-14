# Validación · 14/12/2026

## Comprobado

- Linux, Node.js 24.24.0: **33/33 pruebas aprobadas** (28 anteriores y 5 de integración HTTP).
- `npm ci --ignore-scripts`: instalación reproducible para pruebas/build sin descargar ejecutables.
- `npm run build`: se generan HTML, manifest, service worker e iconos en `public/`.
- Servidor HTTP real en puerto efímero: HTML, recursos PWA, health, configuración, CORS, preflight, JSON malformado, tipo de cuerpo incorrecto, rutas privadas y trabajos inexistentes.
- Sintaxis JavaScript validada. CI repite pruebas y build con Node 20, 22 y 24.
- UI publicada en `https://media-hub-umber.vercel.app/`: renderizado, ayuda para instalación y rechazo de análisis sin confirmar permiso.

## Captura real

`docs/screenshots/mediahub.jpg`: captura de la interfaz pública el 14/12/2026, antes de ingresar enlaces. No muestra una descarga simulada ni demuestra que funcionen los servicios de procesamiento.

## Pendiente

- Descarga completa y reproducción del MP4/MP3 con contenido propio/autorizado para cada plataforma.
- Verificar cancelación y limpieza durante una descarga real.
- Instalar y ejecutar el portable en una máquina Windows.
- Verificar Queue, Daemon, Blob y retención con la configuración real de Vercel.
- Firma del ejecutable y controles de acceso/cuotas antes de admitir usuarios no confiables.

Esta revisión no publica una nueva versión estable de MediaHub hasta cerrar esas verificaciones. Las versiones existentes no se alteran.
