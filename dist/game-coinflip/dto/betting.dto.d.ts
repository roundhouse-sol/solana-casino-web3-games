import { Types } from 'mongoose';
import { CoinFlipFaceEnum } from '../coinflip.schema';
export declare class BettingDto {
    roundId: Types.ObjectId;
    bettingAmount: number;
    bettingFace: CoinFlipFaceEnum;
    isAdrenalineMode: boolean;
    adminTestMode?: boolean;
}
