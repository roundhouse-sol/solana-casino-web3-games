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
exports.CoinflipGameController = void 0;
const common_1 = require("@nestjs/common");
const signedMessage_guard_1 = require("../auth/signedMessage.guard");
const coinflip_game_serivce_1 = require("./coinflip-game.serivce");
const currentUsersInfo_dto_1 = require("./dto/currentUsersInfo.dto");
const botConfigParamsDto_dto_1 = require("./dto/botConfigParamsDto.dto");
const adrenalineMode_dto_1 = require("./dto/adrenalineMode.dto");
let CoinflipGameController = class CoinflipGameController {
    constructor(gameService) {
        this.gameService = gameService;
    }
    async setBotConfig(req, botconfigParams) {
        await this.gameService.changeBotMaxValue(req.user, botconfigParams);
    }
    async getBotMaxValue() {
        return await this.gameService.getBotMaxValue();
    }
    async getRecentRounds(adrenalineModeDto) {
        return await this.gameService.getRecentRounds(adrenalineModeDto.isAdrenalineMode === 'true' ? true : false);
    }
    async getCurrentRound(adrenalineModeDto) {
        return await this.gameService.getCurrentRound(adrenalineModeDto.isAdrenalineMode === 'true' ? true : false);
    }
    async getUserCoinflipInfo(currentUsersInfoDto) {
        return await this.gameService.getCurrentUsersInfo(currentUsersInfoDto.coinflipId);
    }
};
__decorate([
    (0, common_1.UseGuards)(signedMessage_guard_1.ValidUserGuard),
    (0, common_1.Post)('/changeBotMaxValue'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, botConfigParamsDto_dto_1.BotConfigParamsDto]),
    __metadata("design:returntype", Promise)
], CoinflipGameController.prototype, "setBotConfig", null);
__decorate([
    (0, common_1.Get)('/botMaxValue'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CoinflipGameController.prototype, "getBotMaxValue", null);
__decorate([
    (0, common_1.Get)('/recentRounds'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [adrenalineMode_dto_1.AdrenalineModeDto]),
    __metadata("design:returntype", Promise)
], CoinflipGameController.prototype, "getRecentRounds", null);
__decorate([
    (0, common_1.Get)('/currentRound'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [adrenalineMode_dto_1.AdrenalineModeDto]),
    __metadata("design:returntype", Promise)
], CoinflipGameController.prototype, "getCurrentRound", null);
__decorate([
    (0, common_1.Get)('/currentUsersInfo'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [currentUsersInfo_dto_1.CurrentUsersInfoDto]),
    __metadata("design:returntype", Promise)
], CoinflipGameController.prototype, "getUserCoinflipInfo", null);
CoinflipGameController = __decorate([
    (0, common_1.Controller)('coinflip-game'),
    __metadata("design:paramtypes", [coinflip_game_serivce_1.CoinflipGameService])
], CoinflipGameController);
exports.CoinflipGameController = CoinflipGameController;
//# sourceMappingURL=coinflip-game.controller.js.map