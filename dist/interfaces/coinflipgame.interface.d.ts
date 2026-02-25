import { Types } from 'mongoose';
import { CoinFlipFaceEnum } from 'src/game-coinflip/coinflip.schema';
export interface ICoinflipGame {
    _id: Types.ObjectId;
    player: {
        _id: Types.ObjectId;
        publicKey: string;
        username: string;
    };
    opponent: Types.ObjectId;
    coinflip: Types.ObjectId;
    bettingAmount: number;
    bettingFace: CoinFlipFaceEnum;
    isWin: boolean;
    isGetReward: boolean;
    isWager: boolean;
    isAdrenalineMode: boolean;
    adminTestMode: boolean;
    createdAt: Date;
    updatedAt: Date;
}
