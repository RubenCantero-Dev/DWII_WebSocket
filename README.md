# Mini Chat NestJS (HTTP → WebSocket)

Este proyecto es un ejemplo de cómo usar **NestJS** con **WebSocket** y **HTTP** para enviar mensajes en tiempo real.

## Funcionalidad

- Los usuarios pueden enviar mensajes vía HTTP (`POST /chat/send`).
- Los mensajes se reenvían a todos los clientes conectados por WebSocket.
- Frontend simple en `index.html` para enviar y recibir mensajes dinámicamente.

## Tecnologías

- NestJS
- WebSocket (Socket.IO)
- Node.js
- HTML + JavaScript (frontend)

## Instalación

1. Clonar el repositorio:

```bash
git https://github.com/RubenCantero-Dev/DWII_WebSocket
cd REPO_NAME
