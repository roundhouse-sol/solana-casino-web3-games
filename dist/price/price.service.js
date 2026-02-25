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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var PriceService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriceService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
let PriceService = PriceService_1 = class PriceService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(PriceService_1.name);
        this.SOLANA_ID = '5426';
        this.DEFAULT_CACHE_TTL = 300000;
        this.FALLBACK_PRICE = 150;
        this.priceCache = null;
    }
    async getSOLPriceUSD() {
        try {
            if (this.priceCache) {
                const now = Date.now();
                const cacheAge = now - this.priceCache.timestamp;
                const cacheTTL = this.configService.get('PRICE_CACHE_TTL', this.DEFAULT_CACHE_TTL / 1000) * 1000;
                if (cacheAge < cacheTTL) {
                    this.logger.debug(`Returning cached SOL price: $${this.priceCache.price}`);
                    return this.priceCache.price;
                }
            }
            const price = await this.fetchPriceFromCoinMarketCap();
            this.priceCache = {
                price,
                timestamp: Date.now(),
            };
            this.logger.log(`Fetched SOL price from CoinMarketCap: $${price}`);
            return price;
        }
        catch (error) {
            this.logger.error('Failed to get SOL price:', error);
            if (this.priceCache) {
                this.logger.warn(`Using expired cached SOL price: $${this.priceCache.price}`);
                return this.priceCache.price;
            }
            this.logger.warn(`Using fallback SOL price: $${this.FALLBACK_PRICE}`);
            return this.FALLBACK_PRICE;
        }
    }
    async fetchPriceFromCoinMarketCap() {
        const apiKey = this.configService.get('COINMARKETCAP_API_KEY');
        if (!apiKey) {
            throw new Error('CoinMarketCap API key not configured');
        }
        const response = await axios_1.default.get('https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest', {
            params: {
                id: this.SOLANA_ID,
                convert: 'USD',
            },
            headers: {
                'X-CMC_PRO_API_KEY': apiKey,
                'Accept': 'application/json',
            },
        });
        const solData = response.data.data[this.SOLANA_ID];
        if (!solData || !solData.quote || !solData.quote.USD) {
            throw new Error('Invalid response from CoinMarketCap');
        }
        return solData.quote.USD.price;
    }
    clearPriceCache() {
        this.priceCache = null;
        this.logger.log('Price cache cleared');
    }
};
PriceService = PriceService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], PriceService);
exports.PriceService = PriceService;
//# sourceMappingURL=price.service.js.map