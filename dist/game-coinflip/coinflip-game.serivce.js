"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoinflipGameService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const web3_js_1 = require("@solana/web3.js");
const mongoose_2 = require("mongoose");
const user_service_1 = require("../user/user.service");
const coinflip_game_gateway_1 = require("./coinflip-game.gateway");
const coinflip_game_schema_1 = require("./coinflip-game.schema");
const coinflip_schema_1 = require("./coinflip.schema");
const schedule_1 = require("@nestjs/schedule");
const config_1 = require("@nestjs/config");
const anchor = __importStar(require("@project-serum/anchor"));
const anchor_1 = require("@project-serum/anchor");
const dayjs_1 = __importDefault(require("dayjs"));
const utc_1 = __importDefault(require("dayjs/plugin/utc"));
const bot_balance_config_schema_1 = require("./bot-balance-config.schema");
const csprng_1 = require("../utils/csprng");
const config_2 = require("../utils/config");
const redis_1 = require("../utils/redis");
dayjs_1.default.extend(utc_1.default);
const GAME_FEE = 4;
const REF_SHARE_FEE = 5;
const LAST_GAMES_TO_SHOW = 5;
const COINFLIP_GAME_PERIOD = 10;
const COINFLIP_ADRENALINE_GAME_PERIOD = 4;
const COINFLIP_PENDING_PERIOD = 1.5;
const COINFLIP_ADRENALINE_PENDING_PERIOD = 0.5;
const COINFLIP_SAFE_TIME = 500;
const CHANCE_PERCENT = {
    '0.01': 0,
    '0.02': 0,
    '0.05': 0.0125,
    '0.1': 0.025,
    '0.2': 0.05,
    '0.25': 0.06,
    '0.5': 0.125,
    '1': 0.25,
    '2': 0.5,
    '5': 0,
};
const DEFAULT_MAX_BOT_BALANCE = 50 * web3_js_1.LAMPORTS_PER_SOL;
const winStreaksMap = new Map();
const connection = new web3_js_1.Connection('https://mainnet.helius-rpc.com/?api-key=d8493571-12d5-482b-beae-3a044337f346', 'confirmed');
let botPublicKey;
let isProcessingChill = false;
let isProcessingAdrenaline = false;
let CoinflipGameService = class CoinflipGameService {
    constructor(dbConnection, coinflipModel, coinflipGameModel, botBalanceConfigModel, userService, gameGateway, configService) {
        this.dbConnection = dbConnection;
        this.coinflipModel = coinflipModel;
        this.coinflipGameModel = coinflipGameModel;
        this.botBalanceConfigModel = botBalanceConfigModel;
        this.userService = userService;
        this.gameGateway = gameGateway;
        this.configService = configService;
        botPublicKey = this.configService.get('BOT_PUBKEY');
        this.serviceKeypair = web3_js_1.Keypair.fromSecretKey(Uint8Array.from(JSON.parse(this.configService.get('KEYPAIR_SECRET_KEY'))));
        (0, config_2.checkHouseBotBalance)(connection);
    }
    async getCoinflipRedisKey(isAdrenalineMode) {
        return isAdrenalineMode ? 'ad-flips' : 'chill-flips';
    }
    async findDuplicateUserIds(coinflipUsers) {
        const idCount = coinflipUsers.reduce((acc, user) => {
            acc.set(user.player._id, (acc.get(user.player._id) || 0) + 1);
            return acc;
        }, new Map());
        return Array.from(idCount.entries())
            .filter(([_id, count]) => count > 1)
            .map(([id]) => id);
    }
    async controlFunction() {
        await Promise.all([this.handleCoinflip(false), this.handleCoinflip(true)]);
    }
    async startCoinflip(coinflipRedisKey, coinflipCount, currentCoinflip, coinflips, isAdrenalineMode) {
        var _a;
        try {
            const currentTime = Date.now();
            const removeCount = coinflipCount - LAST_GAMES_TO_SHOW * 2;
            let newCoinflip = {};
            newCoinflip._id = (new mongoose_2.Types.ObjectId()).toString();
            newCoinflip.roundNumber = coinflipCount == 0 ? 1 : (currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.roundNumber) + 1;
            newCoinflip.status = coinflip_schema_1.CoinflipStatus.Open;
            newCoinflip.startedAt = currentTime;
            newCoinflip.endedAt = currentTime + (isAdrenalineMode ? COINFLIP_ADRENALINE_GAME_PERIOD : COINFLIP_GAME_PERIOD) * 1000;
            newCoinflip.isAdrenalineMode = isAdrenalineMode;
            newCoinflip.createdAt = new Date(new Date(currentTime).toISOString().replace('Z', '+00:00'));
            newCoinflip.updatedAt = new Date(new Date(currentTime).toISOString().replace('Z', '+00:00'));
            coinflips.push(newCoinflip);
            const newCoinflips = removeCount > 0 ? coinflips.slice(removeCount) : coinflips;
            await redis_1.RedisClient.set(coinflipRedisKey, JSON.stringify(newCoinflips), 'EX', 600);
            const newCoinflipInfo = {
                _id: newCoinflip === null || newCoinflip === void 0 ? void 0 : newCoinflip._id,
                roundNumber: newCoinflip === null || newCoinflip === void 0 ? void 0 : newCoinflip.roundNumber,
                status: newCoinflip === null || newCoinflip === void 0 ? void 0 : newCoinflip.status,
                startedAt: newCoinflip === null || newCoinflip === void 0 ? void 0 : newCoinflip.startedAt,
                endedAt: newCoinflip === null || newCoinflip === void 0 ? void 0 : newCoinflip.endedAt,
                remainingTime: ((_a = newCoinflip === null || newCoinflip === void 0 ? void 0 : newCoinflip.endedAt) !== null && _a !== void 0 ? _a : 0) - currentTime,
                winningFace: newCoinflip === null || newCoinflip === void 0 ? void 0 : newCoinflip.winningFace,
                isAdrenalineMode,
                createdAt: newCoinflip === null || newCoinflip === void 0 ? void 0 : newCoinflip.createdAt,
                updatedAt: newCoinflip === null || newCoinflip === void 0 ? void 0 : newCoinflip.updatedAt,
            };
            this.gameGateway.newCoinflipNotify(newCoinflipInfo);
        }
        catch (e) {
            console.error('Failed to start new coinflip. error: ' + e);
        }
    }
    async handlePending(coinflipRedisKey, coinflips, currentCoinflip, currentTime, isAdrenalineMode) {
        var _a;
        if (currentCoinflip.endedAt > currentTime) {
            if (isAdrenalineMode)
                isProcessingAdrenaline = false;
            else
                isProcessingChill = false;
            return;
        }
        else {
            let winningFace = await (0, csprng_1.getRandomCoinflip)();
            const coinflipGamesObjects = await redis_1.RedisClient.get(currentCoinflip._id.toString());
            const coinflipUsers = (JSON.parse(coinflipGamesObjects) || []);
            const adminTestBets = coinflipUsers.filter(x => x.adminTestMode == true);
            if (adminTestBets.length > 0) {
                const adminBet = adminTestBets[0];
                winningFace = adminBet.bettingFace;
                console.log('>>> ADMIN TEST MODE: Setting winning face to', winningFace === coinflip_schema_1.CoinFlipFaceEnum.Head ? 'HEAD' : 'TAIL', 'for admin', adminBet.player.toString());
            }
            currentCoinflip.winningFace = winningFace;
            currentCoinflip.status = coinflip_schema_1.CoinflipStatus.Pending;
            currentCoinflip.updatedAt = new Date(new Date().toISOString().replace('Z', '+00:00'));
            try {
                const currentCoinflipIndex = coinflips.findIndex(x => x._id == currentCoinflip._id);
                coinflips[currentCoinflipIndex] = currentCoinflip;
                await redis_1.RedisClient.set(coinflipRedisKey, JSON.stringify(coinflips), 'EX', 600);
                const currentCoinflipInfo = {
                    _id: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip._id,
                    roundNumber: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.roundNumber,
                    status: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.status,
                    startedAt: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.startedAt,
                    endedAt: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.endedAt,
                    remainingTime: ((_a = currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.endedAt) !== null && _a !== void 0 ? _a : 0) - currentTime,
                    winningFace: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.winningFace,
                    isAdrenalineMode,
                    createdAt: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.createdAt,
                    updatedAt: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.updatedAt,
                };
                this.gameGateway.updateCoinflip(currentCoinflipInfo);
                if (isAdrenalineMode)
                    isProcessingAdrenaline = false;
                else
                    isProcessingChill = false;
                return;
            }
            catch (e) {
                throw e;
            }
        }
    }
    async handleClose(coinflipRedisKey, coinflips, currentCoinflip, currentTime, isAdrenalineMode) {
        var _a;
        const pendingTime = (isAdrenalineMode ? COINFLIP_ADRENALINE_PENDING_PERIOD : COINFLIP_PENDING_PERIOD) * 1000;
        if (currentCoinflip.endedAt + pendingTime > currentTime) {
            if (isAdrenalineMode)
                isProcessingAdrenaline = false;
            else
                isProcessingChill = false;
            return;
        }
        else {
            if (isAdrenalineMode)
                await this.delay(0);
            else
                await this.delay(2000);
            const coinflipGamesObjects = await redis_1.RedisClient.get(currentCoinflip._id.toString());
            const coinflipUsers = (JSON.parse(coinflipGamesObjects) || []);
            const duplicateUserIds = await this.findDuplicateUserIds(coinflipUsers);
            await Promise.all(duplicateUserIds.map(async (userId) => {
                var _a;
                try {
                    const irregularUser = coinflipUsers.find(x => x.player._id == userId);
                    console.log(`wallet ${(_a = irregularUser === null || irregularUser === void 0 ? void 0 : irregularUser.player) === null || _a === void 0 ? void 0 : _a.publicKey} got banned because of duplicated betting in coinflip`);
                }
                catch (_b) { }
            }));
            currentCoinflip.status = coinflip_schema_1.CoinflipStatus.Close;
            currentCoinflip.updatedAt = new Date(new Date().toISOString().replace('Z', '+00:00'));
            try {
                const currentCoinflipIndex = coinflips.findIndex(x => x._id == currentCoinflip._id);
                coinflips[currentCoinflipIndex] = currentCoinflip;
                await redis_1.RedisClient.set(coinflipRedisKey, JSON.stringify(coinflips), 'EX', 600);
            }
            catch (e) {
                throw e;
            }
            const bot = await this.userService.findByPublicKey(botPublicKey);
            await Promise.all(coinflipUsers.map(async (coinflipUser, _) => {
                try {
                    if (!coinflipUser.isGetReward && !duplicateUserIds.includes(coinflipUser.player._id)) {
                        let isWin = false;
                        const player = await this.userService.findById(coinflipUser.player._id);
                        if (!player.bannedStatus) {
                            const playerKey = player.publicKey;
                            if (!(coinflipUser === null || coinflipUser === void 0 ? void 0 : coinflipUser.isWager)) {
                                if (coinflipUser.bettingAmount == web3_js_1.LAMPORTS_PER_SOL) {
                                    player.flipOneSolBetCount += 1;
                                    if (player.flipOneSolBetCount >= 3) {
                                        player.flipWinOneSolBet = true;
                                    }
                                }
                                if ((player === null || player === void 0 ? void 0 : player.referredBy) && (player === null || player === void 0 ? void 0 : player.referralExpiresAt)) {
                                    const currentTs = new Date();
                                    if (currentTs <= player.referralExpiresAt) {
                                        const refUser = await this.userService.findById(player.referredBy);
                                        const referralShareFee = (refUser === null || refUser === void 0 ? void 0 : refUser.hasReferralBoost)
                                            ? 30
                                            : REF_SHARE_FEE;
                                        const shareFeeAmount = (coinflipUser.bettingAmount * GAME_FEE * referralShareFee) /
                                            100 /
                                            100;
                                        if (refUser) {
                                            if (refUser.totalRefFeesReceived) {
                                                refUser.totalRefFeesReceived += shareFeeAmount;
                                            }
                                            else {
                                                refUser.totalRefFeesReceived = shareFeeAmount;
                                            }
                                        }
                                    }
                                }
                            }
                            if (coinflipUser.bettingFace == currentCoinflip.winningFace) {
                                isWin = true;
                                const currentStreak = winStreaksMap.get(playerKey) || 0;
                                winStreaksMap.set(playerKey, currentStreak + 1);
                                if (coinflipUser === null || coinflipUser === void 0 ? void 0 : coinflipUser.isWager) {
                                    console.log(`${player.publicKey} won free flip - Bet: ${coinflipUser.bettingAmount / web3_js_1.LAMPORTS_PER_SOL} SOL on ${coinflipUser.bettingFace === coinflip_schema_1.CoinFlipFaceEnum.Head ? 'Head' : 'Tail'}, Result: ${currentCoinflip.winningFace === coinflip_schema_1.CoinFlipFaceEnum.Head ? 'Head' : 'Tail'}, Payout: ${(coinflipUser.bettingAmount * 1.05) / web3_js_1.LAMPORTS_PER_SOL} SOL`);
                                }
                            }
                            else {
                                winStreaksMap.set(playerKey, 0);
                                if (!(coinflipUser === null || coinflipUser === void 0 ? void 0 : coinflipUser.isWager)) {
                                }
                                else {
                                    const targetUser = player;
                                    targetUser.winstreakCount = 0;
                                    await targetUser.save();
                                    console.log(`${player.publicKey} lost free flip - Bet: ${coinflipUser.bettingAmount / web3_js_1.LAMPORTS_PER_SOL} SOL on ${coinflipUser.bettingFace === coinflip_schema_1.CoinFlipFaceEnum.Head ? 'Head' : 'Tail'}, Result: ${currentCoinflip.winningFace === coinflip_schema_1.CoinFlipFaceEnum.Head ? 'Head' : 'Tail'}`);
                                }
                            }
                            try {
                                const newCoinflipGame = new this.coinflipGameModel();
                                newCoinflipGame.player = player._id;
                                newCoinflipGame.opponent = bot._id;
                                newCoinflipGame.coinflip = currentCoinflip._id;
                                newCoinflipGame.bettingAmount = coinflipUser.bettingAmount;
                                newCoinflipGame.bettingFace = coinflipUser.bettingFace;
                                newCoinflipGame.isGetReward = true;
                                newCoinflipGame.isWin = isWin;
                                newCoinflipGame.isAdrenalineMode = isAdrenalineMode;
                                newCoinflipGame.adminTestMode = coinflipUser.adminTestMode;
                                await newCoinflipGame.save();
                            }
                            catch (_a) { }
                        }
                    }
                }
                catch (_b) { }
            }));
            if (coinflipUsers.length > 0) {
                await redis_1.RedisClient.del(currentCoinflip._id.toString());
            }
            const currentCoinflipInfo = {
                _id: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip._id,
                roundNumber: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.roundNumber,
                status: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.status,
                startedAt: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.startedAt,
                endedAt: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.endedAt,
                remainingTime: ((_a = currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.endedAt) !== null && _a !== void 0 ? _a : 0) - currentTime,
                winningFace: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.winningFace,
                isAdrenalineMode,
                createdAt: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.createdAt,
                updatedAt: currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.updatedAt,
            };
            this.gameGateway.updateCoinflip(currentCoinflipInfo);
            this.gameGateway.updateRecentRounds(currentCoinflip);
            if (isAdrenalineMode)
                isProcessingAdrenaline = false;
            else
                isProcessingChill = false;
        }
    }
    async handleCoinflip(isAdrenalineMode) {
        if (!isAdrenalineMode && isProcessingChill)
            return;
        if (isAdrenalineMode && isProcessingAdrenaline)
            return;
        const coinflipRedisKey = await this.getCoinflipRedisKey(isAdrenalineMode);
        const coinflipObjects = await redis_1.RedisClient.get(coinflipRedisKey);
        const coinflips = (JSON.parse(coinflipObjects) || []);
        const coinflipCount = coinflips.length;
        let currentCoinflip;
        if (coinflipCount > 0) {
            currentCoinflip = [...coinflips].sort((a, b) => {
                if (a._id < b._id)
                    return 1;
                else
                    return -1;
            })[0];
        }
        const currentTime = Date.now();
        if (coinflipCount == 0 || (currentCoinflip === null || currentCoinflip === void 0 ? void 0 : currentCoinflip.status) == coinflip_schema_1.CoinflipStatus.Close) {
            if (isAdrenalineMode)
                isProcessingAdrenaline = true;
            else
                isProcessingChill = true;
            if (isAdrenalineMode)
                await this.delay(500);
            else
                await this.delay(2000);
            await this.startCoinflip(coinflipRedisKey, coinflipCount, currentCoinflip, coinflips, isAdrenalineMode);
            if (isAdrenalineMode)
                isProcessingAdrenaline = false;
            else
                isProcessingChill = false;
            return;
        }
        else {
            const session = await this.dbConnection.startSession();
            session.startTransaction();
            if (isAdrenalineMode)
                isProcessingAdrenaline = true;
            else
                isProcessingChill = true;
            try {
                if (currentCoinflip && currentCoinflip.status == coinflip_schema_1.CoinflipStatus.Open) {
                    await this.handlePending(coinflipRedisKey, coinflips, currentCoinflip, currentTime, isAdrenalineMode);
                    return;
                }
                else if (currentCoinflip && currentCoinflip.status == coinflip_schema_1.CoinflipStatus.Pending) {
                    await this.handleClose(coinflipRedisKey, coinflips, currentCoinflip, currentTime, isAdrenalineMode);
                    return;
                }
            }
            catch (e) {
                await session.abortTransaction();
                if (isAdrenalineMode)
                    isProcessingAdrenaline = false;
                else
                    isProcessingChill = false;
            }
            finally {
                session.endSession();
            }
        }
    }
    async getRecentRounds(isAdrenalineMode) {
        const coinflipRedisKey = await this.getCoinflipRedisKey(isAdrenalineMode);
        const coinflipObjects = await redis_1.RedisClient.get(coinflipRedisKey);
        const coinflips = (JSON.parse(coinflipObjects) || []);
        coinflips.sort((a, b) => {
            if (a._id < b._id)
                return 1;
            else
                return -1;
        });
        return coinflips
            .filter(x => x.status == coinflip_schema_1.CoinflipStatus.Close)
            .slice(0, LAST_GAMES_TO_SHOW);
    }
    async getCurrentRound(isAdrenalineMode) {
        const coinflipRedisKey = await this.getCoinflipRedisKey(isAdrenalineMode);
        const coinflipObjects = await redis_1.RedisClient.get(coinflipRedisKey);
        const coinflips = (JSON.parse(coinflipObjects) || []);
        const filteredCoinflips = coinflips.filter(x => x.status == coinflip_schema_1.CoinflipStatus.Open);
        filteredCoinflips.sort((a, b) => {
            if (a._id < b._id)
                return 1;
            else
                return -1;
        });
        const currentRoundInfo = filteredCoinflips[0];
        if (currentRoundInfo) {
            const currentTime = Date.now();
            return {
                _id: currentRoundInfo === null || currentRoundInfo === void 0 ? void 0 : currentRoundInfo._id,
                roundNumber: currentRoundInfo === null || currentRoundInfo === void 0 ? void 0 : currentRoundInfo.roundNumber,
                status: currentRoundInfo === null || currentRoundInfo === void 0 ? void 0 : currentRoundInfo.status,
                startedAt: currentRoundInfo === null || currentRoundInfo === void 0 ? void 0 : currentRoundInfo.startedAt,
                endedAt: currentRoundInfo === null || currentRoundInfo === void 0 ? void 0 : currentRoundInfo.endedAt,
                remainingTime: (currentRoundInfo === null || currentRoundInfo === void 0 ? void 0 : currentRoundInfo.endedAt) - currentTime,
                winningFace: currentRoundInfo === null || currentRoundInfo === void 0 ? void 0 : currentRoundInfo.winningFace,
                isAdrenalineMode,
                createdAt: currentRoundInfo === null || currentRoundInfo === void 0 ? void 0 : currentRoundInfo.createdAt,
                updatedAt: currentRoundInfo === null || currentRoundInfo === void 0 ? void 0 : currentRoundInfo.updatedAt,
            };
        }
        else {
            return null;
        }
    }
    async getCurrentUsersInfo(coinflipId) {
        const coinflipGamesObjects = await redis_1.RedisClient.get(coinflipId.toString());
        const coinflipUsers = (JSON.parse(coinflipGamesObjects) || []);
        return coinflipUsers.sort((a, b) => {
            if (a._id < b._id)
                return 1;
            else
                return -1;
        });
    }
    async getUserRecentGames(userId, startDate) {
        const recentGames = await this.coinflipGameModel
            .find({
            player: userId,
            updatedAt: { $gte: new Date(startDate) }
        })
            .exec();
        return recentGames;
    }
    delay(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
    async changeBotMaxValue(user, botConfigParams) {
        if (!user.isAdmin) {
            throw new common_1.HttpException('Only admin can access', common_1.HttpStatus.FORBIDDEN);
        }
        if (botConfigParams.maxValue <= 0) {
            throw new common_1.HttpException('Invalid value', common_1.HttpStatus.BAD_REQUEST);
        }
        const botConfig = await this.botBalanceConfigModel.findOne().exec();
        if (botConfig) {
            botConfig.maxValue = botConfigParams.maxValue;
            await botConfig.save();
        }
        else {
            const newBotBalanceConfig = new this.botBalanceConfigModel();
            newBotBalanceConfig.maxValue = botConfigParams.maxValue;
            await newBotBalanceConfig.save();
        }
    }
    async getBotMaxValue() {
        const botConfig = await this.botBalanceConfigModel.findOne().exec();
        if (botConfig) {
            return botConfig.maxValue;
        }
        else {
            return DEFAULT_MAX_BOT_BALANCE;
        }
    }
    async addFeeToBot() {
        try {
            const bot = await this.userService.findByPublicKey(botPublicKey);
            const totalUserBalance = await this.userService.getUserBalances();
            const houseWalletBalance = await connection.getBalance(this.serviceKeypair.publicKey);
        }
        catch (_a) { }
    }
    async getProvider() {
        const wallet = new anchor.Wallet(this.serviceKeypair);
        const provider = new anchor_1.AnchorProvider(connection, wallet, {
            commitment: 'processed',
        });
        return provider;
    }
    async getBlockTime() {
        const slot = await connection.getSlot();
        const currentBlockTime = await connection.getBlockTime(slot);
        return currentBlockTime || 0;
    }
    async getUserRealProfit(userId, bettingAmount) {
        var _a, _b;
        try {
            const startDate = dayjs_1.default.utc().startOf('day');
            const endDate = dayjs_1.default.utc().endOf('day');
            const conditions = { player: userId, isWager: { $ne: true } };
            conditions.updatedAt = {};
            conditions.updatedAt.$gte = new Date(startDate.toString());
            conditions.updatedAt.$lte = new Date(endDate.toString());
            const statistics = await this.coinflipGameModel
                .aggregate([
                { $match: conditions },
                {
                    $project: {
                        bettingAmount: 1,
                        isWin: 1,
                    },
                },
                {
                    $group: {
                        _id: null,
                        totalVolume: { $sum: '$bettingAmount' },
                        netProfit: {
                            $sum: {
                                $cond: [
                                    { $eq: ["$isWin", true] },
                                    "$bettingAmount",
                                    { $subtract: [0, "$bettingAmount"] }
                                ]
                            }
                        },
                    },
                },
            ]);
            const totalVolume = (((_a = statistics[0]) === null || _a === void 0 ? void 0 : _a.totalVolume) || 0) - bettingAmount;
            const netProfit = (((_b = statistics[0]) === null || _b === void 0 ? void 0 : _b.netProfit) || 0) + bettingAmount;
            if (totalVolume > 0) {
                const totalFee = totalVolume * GAME_FEE / 100;
                const realProfit = netProfit - totalFee;
                return realProfit;
            }
            else {
                return 0;
            }
        }
        catch (e) {
            console.log('Error: in getUserRealProfit: ', e);
            return 10e9;
        }
    }
};
__decorate([
    (0, schedule_1.Cron)('*/1 * * * * *'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CoinflipGameService.prototype, "controlFunction", null);
__decorate([
    (0, schedule_1.Cron)('0 */2 * * * *'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CoinflipGameService.prototype, "addFeeToBot", null);
CoinflipGameService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectConnection)()),
    __param(1, (0, mongoose_1.InjectModel)(coinflip_schema_1.Coinflip.name)),
    __param(2, (0, mongoose_1.InjectModel)(coinflip_game_schema_1.CoinflipGame.name)),
    __param(3, (0, mongoose_1.InjectModel)(bot_balance_config_schema_1.BotBalanceConfig.name)),
    __param(4, (0, common_1.Inject)((0, common_1.forwardRef)(() => user_service_1.UserService))),
    __metadata("design:paramtypes", [mongoose_2.Connection,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        user_service_1.UserService,
        coinflip_game_gateway_1.CoinflipGameGateway,
        config_1.ConfigService])
], CoinflipGameService);
exports.CoinflipGameService = CoinflipGameService;
//# sourceMappingURL=coinflip-game.serivce.js.map