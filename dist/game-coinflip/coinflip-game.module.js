"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoinflipGameModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const user_module_1 = require("../user/user.module");
const coinflip_game_controller_1 = require("./coinflip-game.controller");
const coinflip_game_gateway_1 = require("./coinflip-game.gateway");
const coinflip_game_schema_1 = require("./coinflip-game.schema");
const coinflip_schema_1 = require("./coinflip.schema");
const coinflip_game_serivce_1 = require("./coinflip-game.serivce");
const bot_balance_config_schema_1 = require("./bot-balance-config.schema");
let CoinflipGameModule = class CoinflipGameModule {
};
CoinflipGameModule = __decorate([
    (0, common_1.Module)({
        imports: [
            (0, common_1.forwardRef)(() => user_module_1.UserModule),
            mongoose_1.MongooseModule.forFeature([
                { name: coinflip_game_schema_1.CoinflipGame.name, schema: coinflip_game_schema_1.CoinflipGameSchema },
                { name: coinflip_schema_1.Coinflip.name, schema: coinflip_schema_1.CoinflipSchema },
                { name: bot_balance_config_schema_1.BotBalanceConfig.name, schema: bot_balance_config_schema_1.BotBalanceConfigSchema },
            ]),
        ],
        controllers: [coinflip_game_controller_1.CoinflipGameController],
        providers: [coinflip_game_serivce_1.CoinflipGameService, coinflip_game_gateway_1.CoinflipGameGateway],
        exports: [coinflip_game_serivce_1.CoinflipGameService],
    })
], CoinflipGameModule);
exports.CoinflipGameModule = CoinflipGameModule;
//# sourceMappingURL=coinflip-game.module.js.map