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
import { Document, Types } from 'mongoose';
import { SkillTypeEnum } from 'src/enum/flesh-system.enum';
export type UserDocument = User & Document;
export declare enum IdentityEnum {
    None = 0,
    Leader = 1,
    Fighter = 2
}
export declare class UserSkillInfo {
    skill: SkillTypeEnum;
    level: number;
}
export declare class User {
    publicKey: string;
    username: string;
    usernameLowerCase: string;
    userAvatar: string;
    userRole: string;
    isAdmin: boolean;
    lastMessageAt: number;
    balance: number;
    isGetChance: boolean;
    isGetCardChance: boolean;
    bannedStatus: boolean;
    banReason?: string;
    chatBannedUntil?: Date;
    chatBanPermanent?: boolean;
    chatBanReason?: string;
    totalDailyRewards: number;
    minesCount: number;
    mines3SolPayoutCount: number;
    mines3SolPayoutTarget: number;
    mines3SolPayoutAchieved: boolean;
    minesWinOneSolBet: boolean;
    minesOneSolBetCount: number;
    minesClaimedGift: boolean;
    diceCount: number;
    diceWinCountInRow: number;
    diceWinStreakAchieved: boolean;
    diceWinOneSolBet: boolean;
    diceOneSolBetCount: number;
    diceClaimedGift: boolean;
    flipCount: number;
    flipWinCountInRow: number;
    flipWinStreakAchieved: boolean;
    flipWinOneSolBet: boolean;
    flipOneSolBetCount: number;
    flipClaimedGift: boolean;
    winstreakCount: number;
    highestWinstreakCount: number;
    targetGameCount: number;
    targetWinCountInRow: number;
    minesWinstreak5x5: number;
    minesWinstreak7x7: number;
    minesWinstreak10x10: number;
    refId: string;
    referredBy: Types.ObjectId;
    referredAt: Date;
    referralExpiresAt: Date;
    totalReferred: number;
    totalRefFeesReceived: number;
    hasReferralBoost: boolean;
    referralBoostActivatedAt: Date;
    claimedAt: Date;
    betAt: Date;
    dailyWagerAmount: number;
    arenaWagerAmount: number;
    arenaClaimedCount: number;
    claimableMarkedAt: Date;
    boughtCount: number;
    identity: IdentityEnum;
    nftCount: number;
    currentLevel: number;
    currentTaskIndex: number;
    tasksCompleteStatus: boolean;
    boughtTicketCount: number;
    wagerSol: number;
    winningSol: number;
    winInRowCount: number;
    loseInRowCount: number;
    playedCount: number;
    lastUpdatedTime: number;
    skills: UserSkillInfo[];
    boughtSkillCount: number;
}
export declare const UserSchema: import("mongoose").Schema<User, import("mongoose").Model<User, any, any, any, Document<unknown, any, User> & User & {
    _id: Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, User, Document<unknown, {}, import("mongoose").FlatRecord<User>> & import("mongoose").FlatRecord<User> & {
    _id: Types.ObjectId;
}>;
