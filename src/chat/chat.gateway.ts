// src/chat/chat.gateway.ts
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  },
})
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  // Envía mensaje a todos los clientes conectados
  sendMessageToClients(message: string) {
    this.server.emit('message', message);
  }
}
