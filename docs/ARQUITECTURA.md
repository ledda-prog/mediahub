# Arquitectura y organización

| Ubicación | Función |
| --- | --- |
| `index.html`, `assets/`, `sw.js`, `manifest.webmanifest` | Interfaz responsive, historial local y shell PWA |
| `backend/server.js` | Servidor HTTP local, trabajos y ejecución de yt-dlp/FFmpeg |
| `backend/security.js` | Validación de URLs, proxy con resolución de destino y CORS |
| `backend/config.js`, `backend/formats.js` | Configuración y selección/estimación de formatos |
| `api/` | Functions para la variante Vercel |
| `worker/`, `Dockerfile` | Consumidor de Queue y procesamiento en Daemon |
| `backend/vercel-store.js` | Estado y archivos en Blob privado |
| `desktop/`, `start.ps1` | Inicio Electron y PowerShell |
| `scripts/` | Build estático |
| `tests/`, `backend/test.js` | Pruebas HTTP y suite existente |
| `docs/`, `TESTING.md` | Documentación, capturas y pasos manuales |
| `entrega/` | Entrega ZIP original, conservada |

## Uso local

El navegador llama al servidor Node del mismo origen. Las consultas y trabajos pasan por las validaciones y el proxy de destinos públicos. Los procesos externos ejecutan yt-dlp y FFmpeg; los archivos temporales se sirven por streaming y vencen. El historial de la interfaz permanece en el navegador.

## Vercel

Las Functions en `api/` crean/consultan trabajos; Queue los entrega al proceso `worker/worker.js`; Blob privado almacena estado y archivos. Necesita recursos y configuración de Vercel. Un build del frontend no demuestra que estos servicios estén conectados ni que una descarga completa funcione.

Las rutas originales se conservan porque las usan Vercel, Electron y los scripts de build. La organización nueva se concentra en pruebas y documentación para evitar romper los puntos de entrada.
