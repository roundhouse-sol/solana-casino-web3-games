export interface IAssetsByOwnerResult {
    interface: string;
    id: string;
    content: object;
    authorities: any[];
    compression: object;
    grouping: {
        group_key: string;
        group_value: string;
    }[];
    royalty: object;
    creators: any[];
    ownership: object;
    supply: object;
    mutable: boolean;
    burnt: boolean;
}
export interface ITokenBalances {
    accountIndex: number;
    mint: string;
    owner: string;
    programId: string;
    uiTokenAmount: {
        amount: string;
        decimals: number;
        uiAmount: number;
        uiAmountString: string;
    };
}
export interface IInnerInstructions {
    index: number;
    instructions: {
        accounts: number[];
        data: string;
        programIdIndex: number;
    }[];
}
export interface IRawTransaction {
    blockTime: number;
    indexWithinBlock: number;
    meta: {
        err: null | object;
        fee: number;
        innerInstructions: IInnerInstructions[];
        loadedAddresses: {
            readonly: [];
            writable: [];
        };
        logMessages: string[];
        postBalances: number[];
        postTokenBalances: ITokenBalances[];
        preBalances: number[];
        preTokenBalances: ITokenBalances[];
        rewards: [];
    };
    slot: number;
    transaction: {
        message: {
            accountKeys: string[];
            addressTableLookups: [];
            header: {
                numReadonlySignedAccounts: number;
                numReadonlyUnsignedAccounts: number;
                numRequiredSignatures: number;
            };
            instructions: [];
            recentBlockhash: string;
        };
        signatures: string[];
    };
    version: 0;
}
