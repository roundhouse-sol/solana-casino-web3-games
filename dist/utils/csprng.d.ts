declare enum CoinFlipFaceEnum {
    Head = 0,
    Tail = 1
}
export declare const getRandomDice: () => Promise<number>;
export declare const getRandomCoinflip: () => Promise<CoinFlipFaceEnum>;
export declare const getRandomInt: (min: number, max: number) => number;
export declare const checkStatus: () => Promise<void>;
export declare const getWagerDepositAccordingToSafeBalance: (balance: number) => number[];
export {};
