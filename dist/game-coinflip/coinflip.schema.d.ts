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
export type CoinflipDocument = Coinflip & Document;
export declare enum CoinflipStatus {
    Pending = 0,
    Open = 1,
    Close = 2
}
export declare enum CoinFlipFaceEnum {
    Head = 0,
    Tail = 1
}
export interface ICoinflipInfo {
    _id: string;
    roundNumber: number;
    status: CoinflipStatus;
    startedAt: number;
    endedAt: number;
    remainingTime: number;
    winningFace: CoinFlipFaceEnum;
    isAdrenalineMode: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare class Coinflip {
    roundNumber: number;
    status: CoinflipStatus;
    startedAt: number;
    endedAt: number;
    winningFace: CoinFlipFaceEnum;
    isAdrenalineMode: boolean;
}
export declare const CoinflipSchema: import("mongoose").Schema<Coinflip, import("mongoose").Model<Coinflip, any, any, any, Document<unknown, any, Coinflip> & Coinflip & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Coinflip, Document<unknown, {}, import("mongoose").FlatRecord<Coinflip>> & import("mongoose").FlatRecord<Coinflip> & {
    _id: import("mongoose").Types.ObjectId;
}>;
