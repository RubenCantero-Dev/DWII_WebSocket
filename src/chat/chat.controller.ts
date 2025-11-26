import { Controller, Post, Body } from '@nestjs/common';
import { ChatGateway } from './chat.gateway';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatGateway: ChatGateway) {}

  @Post('send')
  sendMessage(@Body('message') message: string) {
    this.chatGateway.sendMessageToClients(message);
    return { status: 'ok', message };
  }
}