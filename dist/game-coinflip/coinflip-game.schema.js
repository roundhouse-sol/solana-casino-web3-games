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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoinflipGameSchema = exports.CoinflipGame = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const coinflip_schema_1 = require("./coinflip.schema");
let CoinflipGame = class CoinflipGame {
};
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose_2.SchemaTypes.ObjectId, ref: 'User' }),
    __metadata("design:type", Object)
], CoinflipGame.prototype, "player", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose_2.SchemaTypes.ObjectId, ref: 'User' }),
    __metadata("design:type", Object)
], CoinflipGame.prototype, "opponent", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose_2.SchemaTypes.ObjectId, ref: 'Coinflip' }),
    __metadata("design:type", Object)
], CoinflipGame.prototype, "coinflip", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], CoinflipGame.prototype, "bettingAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], CoinflipGame.prototype, "bettingFace", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], CoinflipGame.prototype, "isWin", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], CoinflipGame.prototype, "isGetReward", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: false }),
    __metadata("design:type", Boolean)
], CoinflipGame.prototype, "isWager", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], CoinflipGame.prototype, "isAdrenalineMode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], CoinflipGame.prototype, "adminTestMode", void 0);
CoinflipGame = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, optimisticConcurrency: true })
], CoinflipGame);
exports.CoinflipGame = CoinflipGame;
exports.CoinflipGameSchema = mongoose_1.SchemaFactory.createForClass(CoinflipGame);
//# sourceMappingURL=coinflip-game.schema.js.map