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
exports.MessageService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const config_1 = require("@nestjs/config");
const mongoose_2 = require("mongoose");
const user_service_1 = require("../user/user.service");
const message_gateway_1 = require("./message.gateway");
const message_schema_1 = require("./message.schema");
const favourite_message_schema_1 = require("./favourite-message.schema");
const bad_words_1 = __importDefault(require("bad-words"));
const filter = new bad_words_1.default();
let botPublicKey;
let MessageService = class MessageService {
    constructor(dbConnection, messageModel, favouriteMessageModel, messageGateway, userService, configService) {
        this.dbConnection = dbConnection;
        this.messageModel = messageModel;
        this.favouriteMessageModel = favouriteMessageModel;
        this.messageGateway = messageGateway;
        this.userService = userService;
        this.configService = configService;
        botPublicKey = this.configService.get('BOT_PUBKEY');
    }
    async getLast() {
        const messages = await this.messageModel
            .find()
            .sort({ createdAt: -1 })
            .limit(30)
            .populate('creator', 'username publicKey userAvatar userRole isAdmin');
        return messages;
    }
    async getFavouriteMsgs(user) {
        const messages = await this.favouriteMessageModel
            .find({ user: user === null || user === void 0 ? void 0 : user._id })
            .select('message');
        return messages;
    }
    async create(user, crateMessageDto) {
        var _a;
        if ((user === null || user === void 0 ? void 0 : user.chatBanPermanent) || ((user === null || user === void 0 ? void 0 : user.chatBannedUntil) && user.chatBannedUntil > new Date())) {
            const untilStr = (user === null || user === void 0 ? void 0 : user.chatBanPermanent)
                ? 'permanent'
                : (_a = user.chatBannedUntil) === null || _a === void 0 ? void 0 : _a.toISOString();
            throw new common_1.HttpException(`Chat banned${untilStr === 'permanent' ? ' permanently' : untilStr ? ' until ' + untilStr : ''}`, common_1.HttpStatus.FORBIDDEN);
        }
        const { content, isReply, referenceUsername, referenceMsg, isGift, isGif, isDailyWager, dailyWagerRewards, } = crateMessageDto;
        if (/<[a-z][\s\S]*>/gi.test(content) ||
            /&[#A-Za-z0-9]+;?/gi.test(content)) {
            throw new common_1.HttpException('You are trying to put unsafe content!', common_1.HttpStatus.FORBIDDEN);
        }
        if (content.search('%3C') >= 0 ||
            content.search('x3c') >= 0 ||
            content.search('x3C') >= 0 ||
            content.search('u003c') >= 0 ||
            content.search('u003C') >= 0) {
            throw new common_1.HttpException('You are trying to put unsafe content!', common_1.HttpStatus.FORBIDDEN);
        }
        if (isGif) {
            if (!content.startsWith('https://media.tenor.com')) {
                throw new common_1.HttpException('You are trying to put unsafe content!', common_1.HttpStatus.FORBIDDEN);
            }
        }
        const session = await this.dbConnection.startSession();
        session.startTransaction();
        try {
            if ((user === null || user === void 0 ? void 0 : user.publicKey) !== botPublicKey) {
                if (Date.now() - user.lastMessageAt < 3000)
                    throw new common_1.HttpException('You can write messages every 3 seconds', common_1.HttpStatus.FORBIDDEN);
            }
            let cencoredContent = '';
            if (/(\p{Emoji_Presentation}|\p{Extended_Pictographic})/gu.test(content) &&
                content
                    .replace(/(\p{Emoji_Presentation}|\p{Extended_Pictographic})/gu, '')
                    .trim() == '') {
                cencoredContent = content;
            }
            else {
                cencoredContent = filter.clean(content);
            }
            const newMessage = new this.messageModel({
                content: cencoredContent,
                creator: user,
            });
            if (isReply) {
                newMessage.isReply = isReply;
                newMessage.referenceUsername = referenceUsername;
                newMessage.referenceMsg = referenceMsg;
            }
            if (isGift) {
                newMessage.isGift = isGift;
            }
            if (isGif) {
                newMessage.isGif = isGif;
            }
            if (isDailyWager && dailyWagerRewards) {
                newMessage.isDailyWager = isDailyWager;
                newMessage.dailyWagerRewards = dailyWagerRewards;
            }
            user.$session(session);
            newMessage.$session(session);
            await Promise.all([
                this.userService.updateLastMessage(user._id),
                newMessage.save(),
            ]);
            await session.commitTransaction();
            this.messageGateway.newMessageNotify(newMessage);
        }
        catch (e) {
            await session.abortTransaction();
            console.error('Failed to save message: ' + e);
        }
        finally {
            session.endSession();
        }
    }
    async starMessage(user, starMessageDto) {
        const session = await this.dbConnection.startSession();
        session.startTransaction();
        try {
            const { messageId } = starMessageDto;
            const message = await this.messageModel
                .findOne({ _id: messageId })
                .populate('creator', 'username publicKey userAvatar userRole isAdmin')
                .exec();
            const isExist = (await this.favouriteMessageModel
                .countDocuments({ message: messageId, user: user === null || user === void 0 ? void 0 : user._id })
                .exec()) > 0
                ? true
                : false;
            message.$session(session);
            if (isExist) {
                message.staredCount -= 1;
                await this.favouriteMessageModel
                    .deleteOne({ message: messageId, user: user === null || user === void 0 ? void 0 : user._id })
                    .exec();
            }
            else {
                const newData = new this.favouriteMessageModel({
                    user: user,
                    message: messageId,
                });
                newData.$session(session);
                await newData.save();
                message.staredCount += 1;
            }
            await message.save();
            await session.commitTransaction();
            this.messageGateway.updateMessageNotify(message);
        }
        catch (e) {
            await session.abortTransaction();
            console.error('Failed to save message: ' + e);
        }
        finally {
            session.endSession();
        }
    }
    async deleteMessage(messageId) {
        try {
            const message = await this.messageModel.findById(messageId);
            if (!message) {
                throw new Error('Message not found');
            }
            await this.messageModel.deleteOne({ _id: messageId });
            await this.favouriteMessageModel.deleteMany({ message: messageId });
            return { success: true, message: 'Message deleted successfully' };
        }
        catch (error) {
            console.error('Failed to delete message:', error);
            throw new Error('Failed to delete message');
        }
    }
};
MessageService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectConnection)()),
    __param(1, (0, mongoose_1.InjectModel)(message_schema_1.Message.name)),
    __param(2, (0, mongoose_1.InjectModel)(favourite_message_schema_1.FavouriteMessage.name)),
    __param(4, (0, common_1.Inject)((0, common_1.forwardRef)(() => user_service_1.UserService))),
    __metadata("design:paramtypes", [mongoose_2.Connection,
        mongoose_2.Model,
        mongoose_2.Model,
        message_gateway_1.MessageGateway,
        user_service_1.UserService,
        config_1.ConfigService])
], MessageService);
exports.MessageService = MessageService;
//# sourceMappingURL=message.service.js.map