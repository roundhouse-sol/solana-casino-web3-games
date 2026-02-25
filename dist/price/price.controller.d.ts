import { PriceService } from './price.service';
export declare class PriceController {
    private readonly priceService;
    constructor(priceService: PriceService);
    getSOLPrice(): Promise<{
        symbol: string;
        currency: string;
        price: number;
        timestamp: string;
    }>;
}
