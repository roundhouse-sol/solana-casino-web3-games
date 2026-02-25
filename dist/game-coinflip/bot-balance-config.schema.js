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
exports.BotBalanceConfigSchema = exports.BotBalanceConfig = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const web3_js_1 = require("@solana/web3.js");
let BotBalanceConfig = class BotBalanceConfig {
};
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: 50 * web3_js_1.LAMPORTS_PER_SOL }),
    __metadata("design:type", Number)
], BotBalanceConfig.prototype, "maxValue", void 0);
BotBalanceConfig = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, optimisticConcurrency: true })
], BotBalanceConfig);
exports.BotBalanceConfig = BotBalanceConfig;
exports.BotBalanceConfigSchema = mongoose_1.SchemaFactory.createForClass(BotBalanceConfig);
//# sourceMappingURL=bot-balance-config.schema.js.map