/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose/types/inferschematype" />
import { Document } from 'mongoose';
import { UserDocument } from 'src/user/user.schema';
import { CoinflipDocument, CoinFlipFaceEnum } from 'src/game-coinflip/coinflip.schema';
export type CoinflipGameDocument = CoinflipGame & Document;
export declare class CoinflipGame {
    player: UserDocument;
    opponent: UserDocument;
    coinflip: CoinflipDocument;
    bettingAmount: number;
    bettingFace: CoinFlipFaceEnum;
    isWin: boolean;
    isGetReward: boolean;
    isWager: boolean;
    isAdrenalineMode: boolean;
    adminTestMode: boolean;
}
export declare const CoinflipGameSchema: import("mongoose").Schema<CoinflipGame, import("mongoose").Model<CoinflipGame, any, any, any, Document<unknown, any, CoinflipGame> & CoinflipGame & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, CoinflipGame, Document<unknown, {}, import("mongoose").FlatRecord<CoinflipGame>> & import("mongoose").FlatRecord<CoinflipGame> & {
    _id: import("mongoose").Types.ObjectId;
}>;
