import { PublicKey } from '@solana/web3.js';
import { UserDocument } from 'src/user/user.schema';
import { SkillTypeEnum } from 'src/enum/flesh-system.enum';
export declare const getSkillLevel: (user: UserDocument, skill: SkillTypeEnum) => number;
export declare const getWolfMultiplier: (nftCount: number) => number;
export declare const wagerValueToNftMint: (wagerValue: number) => PublicKey | undefined;
export declare const checkIsAvailableToSkipTier: (userLevel: number, nftCount: number) => {
    isAvailable: boolean;
    targetNftCount: number;
};
export declare const checkUserIdentity: (user: UserDocument) => Promise<void>;
