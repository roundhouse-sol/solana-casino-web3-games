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
exports.CoinflipSchema = exports.Coinflip = exports.CoinFlipFaceEnum = exports.CoinflipStatus = void 0;
const mongoose_1 = require("@nestjs/mongoose");
var CoinflipStatus;
(function (CoinflipStatus) {
    CoinflipStatus[CoinflipStatus["Pending"] = 0] = "Pending";
    CoinflipStatus[CoinflipStatus["Open"] = 1] = "Open";
    CoinflipStatus[CoinflipStatus["Close"] = 2] = "Close";
})(CoinflipStatus = exports.CoinflipStatus || (exports.CoinflipStatus = {}));
var CoinFlipFaceEnum;
(function (CoinFlipFaceEnum) {
    CoinFlipFaceEnum[CoinFlipFaceEnum["Head"] = 0] = "Head";
    CoinFlipFaceEnum[CoinFlipFaceEnum["Tail"] = 1] = "Tail";
})(CoinFlipFaceEnum = exports.CoinFlipFaceEnum || (exports.CoinFlipFaceEnum = {}));
let Coinflip = class Coinflip {
};
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Coinflip.prototype, "roundNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Coinflip.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Coinflip.prototype, "startedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Coinflip.prototype, "endedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Coinflip.prototype, "winningFace", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], Coinflip.prototype, "isAdrenalineMode", void 0);
Coinflip = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, optimisticConcurrency: true })
], Coinflip);
exports.Coinflip = Coinflip;
exports.CoinflipSchema = mongoose_1.SchemaFactory.createForClass(Coinflip);
//# sourceMappingURL=coinflip.schema.js.map