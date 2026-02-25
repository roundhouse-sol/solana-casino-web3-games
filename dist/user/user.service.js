"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const mongoose_1 = require("@nestjs/mongoose");
const web3_js_1 = require("@solana/web3.js");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./user.schema");
const tweetnacl_1 = require("tweetnacl");
const user_gateway_1 = require("./user.gateway");
const config_1 = require("@nestjs/config");
const message_service_1 = require("../message/message.service");
const csprng_1 = require("../utils/csprng");
const dayjs_1 = __importDefault(require("dayjs"));
const utc_1 = __importDefault(require("dayjs/plugin/utc"));
const bad_words_1 = __importDefault(require("bad-words"));
dayjs_1.default.extend(utc_1.default);
const filter = new bad_words_1.default();
const DEFAULT_GAME_COUNT = 100;
const DEFAULT_WIN_COUNT_IN_ROW = 9;
const WINSTREAK_COUNT = 9;
const DAY_IN_SECONDS = 86400;
const plainMessage = 'Login to the BiteClub';
const messageToSign = Uint8Array.from(Buffer.from(plainMessage));
const MEMO_PROGRAM_ID = new web3_js_1.PublicKey('MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr');
const maxRetryCount = 15;
let botPublicKey;
const inProgressingList = [];
let UserService = class UserService {
    constructor(dbConnection, userModel, userGateway, messageService, configService) {
        this.dbConnection = dbConnection;
        this.userModel = userModel;
        this.userGateway = userGateway;
        this.messageService = messageService;
        this.configService = configService;
        botPublicKey = this.configService.get('BOT_PUBKEY');
        this.serviceKeypair = web3_js_1.Keypair.fromSecretKey(Uint8Array.from(JSON.parse(this.configService.get('KEYPAIR_SECRET_KEY'))));
        this.getUserBalances();
    }
    async getUserBalances() {
        const users = await this.userModel.find({ balance: { $gt: 0 } }, { _id: 0, balance: 1 });
        let balances = 0;
        for (let i = 0; i < users.length; i++) {
            balances += users[i].balance;
        }
        console.log({ balances: balances / web3_js_1.LAMPORTS_PER_SOL });
        return balances;
    }
    async giveGift(userPubkey) {
        try {
            const targetUser = await this.findByPublicKey(userPubkey);
            if (!targetUser) {
                throw new common_1.HttpException('Invalid user publickey!', common_1.HttpStatus.BAD_REQUEST);
            }
            if (targetUser.isGetChance) {
                throw new common_1.HttpException('Already have a spin!', common_1.HttpStatus.BAD_REQUEST);
            }
            targetUser.isGetChance = true;
            await targetUser.save();
        }
        catch (e) {
            console.log('Error in giveGift(): ');
            console.log(e);
            throw new common_1.HttpException(e, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async edit(user, editUserDto) {
        const { username, userAvatar } = editUserDto;
        if (username !== user.username) {
            const trimmedUsername = username.trim();
            if (!trimmedUsername) {
                throw new common_1.HttpException('Username cannot be empty', common_1.HttpStatus.BAD_REQUEST);
            }
            const userWithSameUsername = await this.findByUsernameLowerCase(trimmedUsername.toLowerCase());
            if (userWithSameUsername && !userWithSameUsername.equals(user))
                throw new common_1.HttpException('Username is already taken', common_1.HttpStatus.FORBIDDEN);
            if (filter.isProfane(trimmedUsername.toLowerCase()))
                throw new common_1.HttpException('Username contains NSFW words', common_1.HttpStatus.FORBIDDEN);
            user.username = trimmedUsername;
            user.usernameLowerCase = trimmedUsername.toLowerCase();
        }
        if (userAvatar !== user.userAvatar) {
            user.userAvatar = userAvatar;
        }
        await user.save();
    }
    async status() {
        await (0, csprng_1.checkStatus)();
    }
    async activateReferral(user, customCode) {
        if (user.refId) {
            throw new common_1.HttpException('Referral program already activated', common_1.HttpStatus.BAD_REQUEST);
        }
        let refId;
        if (customCode) {
            if (!this.isValidReferralCode(customCode)) {
                throw new common_1.HttpException('Invalid referral code. Must be 2-8 characters, letters and numbers only', common_1.HttpStatus.BAD_REQUEST);
            }
            const existing = await this.userModel
                .findOne({ refId: customCode.toUpperCase() })
                .exec();
            if (existing) {
                throw new common_1.HttpException('This referral code is already taken', common_1.HttpStatus.BAD_REQUEST);
            }
            refId = customCode.toUpperCase();
        }
        else {
            let isUnique = false;
            while (!isUnique) {
                refId = this.generateReferralCode();
                const existing = await this.userModel.findOne({ refId }).exec();
                if (!existing) {
                    isUnique = true;
                }
            }
        }
        user.refId = refId;
        await user.save();
        return { refId };
    }
    generateReferralCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }
    isValidReferralCode(code) {
        const regex = /^[A-Za-z0-9]{2,8}$/;
        return regex.test(code);
    }
    async checkReferralCodeAvailability(code) {
        console.log('Checking referral code availability for:', code);
        if (!this.isValidReferralCode(code)) {
            console.log('Code validation failed for:', code);
            return {
                available: false,
                reason: 'Invalid format. Must be 2-8 characters, letters and numbers only',
            };
        }
        const upperCode = code.toUpperCase();
        console.log('Searching for existing code:', upperCode);
        const existing = await this.userModel.findOne({ refId: upperCode }).exec();
        if (existing) {
            console.log('Code already exists:', upperCode);
            return { available: false, reason: 'This code is already taken' };
        }
        console.log('Code is available:', upperCode);
        return { available: true };
    }
    async validateReferralCode(code) {
        if (!this.isValidReferralCode(code)) {
            return {
                valid: false,
                reason: 'Invalid format. Must be 2-8 characters, letters and numbers only',
            };
        }
        const upperCode = code.toUpperCase();
        const existing = await this.userModel.findOne({ refId: upperCode }).exec();
        if (existing) {
            return { valid: true, code: upperCode };
        }
        return { valid: false, reason: 'This referral code does not exist' };
    }
    async applyReferralCode(user, code) {
        if (!code || !this.isValidReferralCode(code)) {
            throw new common_1.HttpException('Invalid referral code format', common_1.HttpStatus.BAD_REQUEST);
        }
        const upperCode = code.toUpperCase();
        const referrer = await this.userModel.findOne({ refId: upperCode }).exec();
        if (!referrer) {
            throw new common_1.HttpException('This referral code does not exist', common_1.HttpStatus.BAD_REQUEST);
        }
        if (referrer._id.equals(user._id)) {
            throw new common_1.HttpException('You cannot use your own referral code', common_1.HttpStatus.BAD_REQUEST);
        }
        if (user.referredBy) {
            const oldReferrer = await this.userModel.findById(user.referredBy).exec();
            if (oldReferrer) {
                oldReferrer.totalReferred = Math.max(0, (oldReferrer.totalReferred || 0) - 1);
                await oldReferrer.save();
            }
        }
        user.referredBy = referrer._id;
        user.referredAt = new Date();
        user.referralExpiresAt = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
        await user.save();
        referrer.totalReferred = (referrer.totalReferred || 0) + 1;
        await referrer.save();
        return {
            success: true,
            message: 'Referral code applied successfully',
            referrerUsername: referrer.username || 'Anonymous',
            expiresAt: user.referralExpiresAt,
        };
    }
    async removeReferral(user) {
        if (!user.referredBy) {
            throw new common_1.HttpException('You do not have an active referral', common_1.HttpStatus.BAD_REQUEST);
        }
        const referrer = await this.userModel.findById(user.referredBy).exec();
        if (referrer) {
            referrer.totalReferred = Math.max(0, (referrer.totalReferred || 0) - 1);
            await referrer.save();
        }
        user.referredBy = null;
        user.referredAt = null;
        user.referralExpiresAt = null;
        await user.save();
        return {
            success: true,
            message: 'Referral removed successfully',
        };
    }
    async handleReferral(publicKey, refCode) {
        if (!refCode)
            return;
        const referrer = await this.userModel.findOne({ refId: refCode }).exec();
        if (!referrer)
            return;
        const user = await this.userModel.findOne({ publicKey }).exec();
        if (!user)
            return;
        if (referrer._id.equals(user._id))
            return;
        if (user.referredBy &&
            user.referralExpiresAt &&
            user.referralExpiresAt > new Date()) {
            return;
        }
        user.referredBy = referrer._id;
        user.referredAt = new Date();
        user.referralExpiresAt = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
        await user.save();
        referrer.totalReferred = (referrer.totalReferred || 0) + 1;
        await referrer.save();
    }
    async calculateReferralFees(userId, platformFee) {
        const user = await this.userModel.findById(userId).exec();
        if (!user || !user.referredBy || !user.referralExpiresAt)
            return;
        if (user.referralExpiresAt < new Date())
            return;
        const referrer = await this.userModel.findById(user.referredBy).exec();
        if (!referrer)
            return;
        const referralPercentage = referrer.hasReferralBoost ? 0.3 : 0.2;
        const referralFee = platformFee * referralPercentage;
        await this.userModel
            .findByIdAndUpdate(user.referredBy, {
            $inc: { totalRefFeesReceived: referralFee },
        })
            .exec();
    }
    async create(createUserDto) {
        var _a;
        const { publicKey, refId } = createUserDto;
        const currentTargetGameCount = ((_a = (await this.userModel
            .findOne({ isAdmin: true })
            .select('targetGameCount')
            .exec())) === null || _a === void 0 ? void 0 : _a.targetGameCount) || DEFAULT_GAME_COUNT;
        const createdUser = new this.userModel();
        createdUser.publicKey = publicKey;
        createdUser.targetGameCount = currentTargetGameCount;
        if (refId) {
            createdUser.refId = refId;
        }
        return createdUser.save();
    }
    async findById(userId) {
        return this.userModel.findById(userId).exec();
    }
    async updateBalanceAtomic(userId, balanceChange, minimumBalance = 0) {
        const query = {
            _id: userId,
            balance: { $gte: minimumBalance },
        };
        const update = {
            $inc: { balance: balanceChange },
        };
        return this.userModel.findOneAndUpdate(query, update, { new: true, runValidators: true }).exec();
    }
    async findByPublicKey(publicKey, isForUserStats) {
        if (isForUserStats) {
            return this.userModel
                .findOne({ publicKey })
                .populate('referredBy')
                .exec();
        }
        else {
            return this.userModel
                .findOne({ publicKey })
                .exec();
        }
    }
    async findByUsernameLowerCase(usernameLowerCase) {
        return this.userModel.findOne({ usernameLowerCase }).exec();
    }
    async getAllUsers() {
        return await this.userModel
            .find()
            .select('publicKey username userAvatar')
            .exec();
    }
    async getAllUsersForFlesh() {
        return await this.userModel
            .find({
            $or: [
                { identity: user_schema_1.IdentityEnum.Leader },
                { identity: user_schema_1.IdentityEnum.Fighter },
            ],
        })
            .select('_id publicKey nftCount identity currentLevel skills')
            .exec();
    }
    async getAllUsersForAdmin() {
        return await this.userModel
            .find()
            .select('publicKey username balance bannedStatus identity currentLevel currentTaskIndex createdAt')
            .exec();
    }
    async verifySignature(publicKey, signedMessage) {
        const pK = new web3_js_1.PublicKey(publicKey);
        const isVerified = tweetnacl_1.sign.detached.verify(messageToSign, signedMessage, Uint8Array.from(pK.toBuffer()));
        return isVerified;
    }
    async verifyLedgerSingedTransaction(tx) {
        try {
            const inx = tx.instructions[2];
            if (!inx.programId.equals(MEMO_PROGRAM_ID)) {
                console.log('inx.programId', inx.programId.toBase58());
                return false;
            }
            if (inx.data.toString() != plainMessage) {
                console.log('inx.data', inx.data);
                return false;
            }
            if (!tx.verifySignatures())
                return false;
        }
        catch (e) {
            console.log('e', e);
            return false;
        }
        return true;
    }
    balanceChangeNotify(user, amount) {
        this.userGateway.balanceChangeNotify(user._id, amount);
    }
    async newWagerRaceStartNotify(remainingTime) {
        this.userGateway.newWagerRaceStartNotify(remainingTime);
    }
    async updateLastMessage(userId) {
        await this.userModel.updateOne({ _id: userId }, { lastMessageAt: Date.now() });
    }
    async getCurrentDateAndTime() {
        const utcNow = (0, dayjs_1.default)().utc();
        const currentHour = utcNow.hour();
        const currentMinute = utcNow.minute();
        const currentSecond = utcNow.second();
        const remainingTime = (23 - currentHour) * 3600 +
            (59 - currentMinute) * 60 +
            (59 - currentSecond) * 1;
        return {
            currentDate: utcNow.date(),
            currentTime: utcNow.unix(),
            remainingTime: remainingTime * 1000,
        };
    }
    async getRandomInt(min, max) {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min) + min);
    }
    async delay(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
    async activateReferralBoost(publicKey) {
        try {
            console.log('Activating referral boost for:', publicKey);
            const user = await this.userModel
                .findOneAndUpdate({ publicKey }, {
                $set: {
                    hasReferralBoost: true,
                    referralBoostActivatedAt: new Date(),
                },
            }, { new: true })
                .exec();
            if (!user) {
                throw new common_1.HttpException('User not found', common_1.HttpStatus.NOT_FOUND);
            }
            console.log('Referral boost activated for user:', {
                publicKey: user.publicKey,
                hasReferralBoost: user.hasReferralBoost,
                referralBoostActivatedAt: user.referralBoostActivatedAt,
            });
            return {
                success: true,
                message: 'Referral boost activated successfully',
                user: {
                    publicKey: user.publicKey,
                    username: user.username,
                    hasReferralBoost: user.hasReferralBoost,
                    referralBoostActivatedAt: user.referralBoostActivatedAt,
                },
            };
        }
        catch (e) {
            console.error('Error activating referral boost:', e);
            throw new common_1.HttpException(e.message || 'Failed to activate referral boost', e.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async deactivateReferralBoost(publicKey) {
        try {
            const user = await this.userModel
                .findOneAndUpdate({ publicKey }, {
                $set: {
                    hasReferralBoost: false,
                },
            }, { new: true })
                .exec();
            if (!user) {
                throw new common_1.HttpException('User not found', common_1.HttpStatus.NOT_FOUND);
            }
            return {
                success: true,
                message: 'Referral boost deactivated successfully',
                user: {
                    publicKey: user.publicKey,
                    username: user.username,
                    hasReferralBoost: user.hasReferralBoost,
                },
            };
        }
        catch (e) {
            console.error('Error deactivating referral boost:', e);
            throw new common_1.HttpException(e.message || 'Failed to deactivate referral boost', e.status || common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getReferralBoostUsers() {
        try {
            console.log('Fetching users with referral boost...');
            const users = await this.userModel
                .find({ hasReferralBoost: { $eq: true } })
                .select('publicKey username totalReferred totalRefFeesReceived referralBoostActivatedAt hasReferralBoost')
                .exec();
            console.log(`Found ${users.length} users with referral boost`);
            const usersWithStats = await Promise.all(users.map(async (user) => {
                const referredUsers = await this.userModel
                    .find({ referredBy: user._id })
                    .select('publicKey')
                    .exec();
                const userData = {
                    publicKey: user.publicKey,
                    username: user.username || user.publicKey,
                    totalReferred: user.totalReferred || 0,
                    totalSolReferred: (user.totalRefFeesReceived || 0) / web3_js_1.LAMPORTS_PER_SOL,
                    referralBoostActivatedAt: user.referralBoostActivatedAt,
                };
                console.log('User data:', userData);
                return userData;
            }));
            return {
                success: true,
                users: usersWithStats,
            };
        }
        catch (e) {
            console.error('Error getting referral boost users:', e);
            throw new common_1.HttpException('Failed to get referral boost users', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_10_SECONDS),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UserService.prototype, "status", null);
UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectConnection)()),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(2, (0, common_1.Inject)((0, common_1.forwardRef)(() => user_gateway_1.UserGateway))),
    __param(3, (0, common_1.Inject)((0, common_1.forwardRef)(() => message_service_1.MessageService))),
    __metadata("design:paramtypes", [mongoose_2.Connection,
        mongoose_2.Model,
        user_gateway_1.UserGateway,
        message_service_1.MessageService,
        config_1.ConfigService])
], UserService);
exports.UserService = UserService;
//# sourceMappingURL=user.service.js.map