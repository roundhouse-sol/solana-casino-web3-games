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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageController = void 0;
const common_1 = require("@nestjs/common");
const signedMessage_guard_1 = require("../auth/signedMessage.guard");
const createMessage_dto_1 = require("./dto/createMessage.dto");
const starMessage_dto_1 = require("./dto/starMessage.dto");
const message_service_1 = require("./message.service");
let MessageController = class MessageController {
    constructor(messageService) {
        this.messageService = messageService;
    }
    async getLast() {
        const messages = await this.messageService.getLast();
        return messages;
    }
    async getFavouriteMsgs(req) {
        const { user } = req;
        const messages = await this.messageService.getFavouriteMsgs(user);
        return messages;
    }
    async createMessage(req, crateMessageDto) {
        const { user } = req;
        return await this.messageService.create(user, crateMessageDto);
    }
    async starMessage(req, starMessageDto) {
        const { user } = req;
        return await this.messageService.starMessage(user, starMessageDto);
    }
    async deleteMessage(req, messageId) {
        const { user } = req;
        if (!(user === null || user === void 0 ? void 0 : user.isAdmin)) {
            throw new Error('Unauthorized: Only admins can delete messages');
        }
        return await this.messageService.deleteMessage(messageId);
    }
};
__decorate([
    (0, common_1.Post)('/last'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], MessageController.prototype, "getLast", null);
__decorate([
    (0, common_1.UseGuards)(signedMessage_guard_1.ValidUserGuard),
    (0, common_1.Post)('/favouriteMsgs'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MessageController.prototype, "getFavouriteMsgs", null);
__decorate([
    (0, common_1.UseGuards)(signedMessage_guard_1.ValidUserGuard),
    (0, common_1.HttpCode)(201),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, createMessage_dto_1.CreateMessageDto]),
    __metadata("design:returntype", Promise)
], MessageController.prototype, "createMessage", null);
__decorate([
    (0, common_1.UseGuards)(signedMessage_guard_1.ValidUserGuard),
    (0, common_1.Post)('/starMessage'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, starMessage_dto_1.StarMessageDto]),
    __metadata("design:returntype", Promise)
], MessageController.prototype, "starMessage", null);
__decorate([
    (0, common_1.UseGuards)(signedMessage_guard_1.ValidUserGuard),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], MessageController.prototype, "deleteMessage", null);
MessageController = __decorate([
    (0, common_1.Controller)('message'),
    __metadata("design:paramtypes", [message_service_1.MessageService])
], MessageController);
exports.MessageController = MessageController;
//# sourceMappingURL=message.controller.js.map