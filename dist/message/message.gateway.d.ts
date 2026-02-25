import { OnGatewayConnection } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { MessageDocument } from './message.schema';
export declare class MessageGateway implements OnGatewayConnection {
    server: Server;
    handleConnection(_client: any, ..._args: any[]): void;
    newMessageNotify(message: MessageDocument): void;
    updateMessageNotify(message: MessageDocument): void;
}
