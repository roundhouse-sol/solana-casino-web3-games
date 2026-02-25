import { Types } from 'mongoose';
import { CoinFlipFaceEnum } from '../coinflip.schema';
export declare class FreebettingDto {
    roundId: Types.ObjectId;
    bettingFace: CoinFlipFaceEnum;
    isAdrenalineMode: boolean;
    adminTestMode?: boolean;
}
