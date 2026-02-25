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
import { Keypair } from '@solana/web3.js';
import { Connection as MongoConnection, Model, Types } from 'mongoose';
import { UserDocument } from 'src/user/user.schema';
import { UserService } from 'src/user/user.service';
import { CoinflipGameGateway } from './coinflip-game.gateway';
import { CoinflipGame, CoinflipGameDocument } from './coinflip-game.schema';
import { CoinflipDocument, ICoinflipInfo } from './coinflip.schema';
import { ConfigService } from '@nestjs/config';
import * as anchor from '@project-serum/anchor';
import { BotConfigParamsDto } from './dto/botConfigParamsDto.dto';
import { BotBalanceConfigDocument } from './bot-balance-config.schema';
import { ICoinflipGame } from 'src/interfaces/coinflipgame.interface';
export declare class CoinflipGameService {
    private readonly dbConnection;
    private coinflipModel;
    private coinflipGameModel;
    private botBalanceConfigModel;
    private userService;
    private gameGateway;
    private configService;
    serviceKeypair: Keypair;
    constructor(dbConnection: MongoConnection, coinflipModel: Model<CoinflipDocument>, coinflipGameModel: Model<CoinflipGameDocument>, botBalanceConfigModel: Model<BotBalanceConfigDocument>, userService: UserService, gameGateway: CoinflipGameGateway, configService: ConfigService);
    getCoinflipRedisKey(isAdrenalineMode: boolean): Promise<string>;
    findDuplicateUserIds(coinflipUsers: ICoinflipGame[]): Promise<any[]>;
    controlFunction(): Promise<void>;
    startCoinflip(coinflipRedisKey: string, coinflipCount: number, currentCoinflip: ICoinflipInfo | undefined, coinflips: ICoinflipInfo[], isAdrenalineMode: boolean): Promise<void>;
    handlePending(coinflipRedisKey: string, coinflips: ICoinflipInfo[], currentCoinflip: ICoinflipInfo, currentTime: number, isAdrenalineMode: boolean): Promise<void>;
    handleClose(coinflipRedisKey: string, coinflips: ICoinflipInfo[], currentCoinflip: ICoinflipInfo, currentTime: number, isAdrenalineMode: boolean): Promise<void>;
    handleCoinflip(isAdrenalineMode: boolean): Promise<void>;
    getRecentRounds(isAdrenalineMode: boolean): Promise<ICoinflipInfo[]>;
    getCurrentRound(isAdrenalineMode: boolean): Promise<ICoinflipInfo | null>;
    getCurrentUsersInfo(coinflipId: Types.ObjectId): Promise<ICoinflipGame[]>;
    getUserRecentGames(userId: Types.ObjectId, startDate: string): Promise<(import("mongoose").Document<unknown, {}, CoinflipGameDocument> & CoinflipGame & import("mongoose").Document<any, any, any> & {
        _id: Types.ObjectId;
    })[]>;
    delay(ms: number): Promise<unknown>;
    changeBotMaxValue(user: UserDocument, botConfigParams: BotConfigParamsDto): Promise<void>;
    getBotMaxValue(): Promise<number>;
    addFeeToBot(): Promise<void>;
    getProvider(): Promise<anchor.AnchorProvider>;
    getBlockTime(): Promise<number>;
    getUserRealProfit(userId: any, bettingAmount: number): Promise<number>;
}
