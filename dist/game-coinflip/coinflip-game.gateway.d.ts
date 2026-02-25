import { OnGatewayConnection } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { ICoinflipInfo } from './coinflip.schema';
import { CoinflipGameDocument } from './coinflip-game.schema';
export declare class CoinflipGameGateway implements OnGatewayConnection {
    server: Server;
    handleConnection(_client: any, ..._args: any[]): void;
    newCoinflipNotify(newCoinflip: ICoinflipInfo): void;
    newBettingNotify(newBetting: CoinflipGameDocument): void;
    updateCoinflip(updatedCoinflip: ICoinflipInfo): void;
    updateRecentRounds(oldCoinflip: ICoinflipInfo): void;
}
