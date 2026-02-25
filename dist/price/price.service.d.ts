import { ConfigService } from '@nestjs/config';
export declare class PriceService {
    private readonly configService;
    private readonly logger;
    private readonly SOLANA_ID;
    private readonly DEFAULT_CACHE_TTL;
    private readonly FALLBACK_PRICE;
    private priceCache;
    constructor(configService: ConfigService);
    getSOLPriceUSD(): Promise<number>;
    private fetchPriceFromCoinMarketCap;
    clearPriceCache(): void;
}
