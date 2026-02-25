import { Keypair, Transaction } from '@solana/web3.js';
import { Connection as MongoConnection, Model, ObjectId, Types } from 'mongoose';
import { CreateUserDto } from './dto/createUser.dto';
import { UserDocument } from './user.schema';
import { UserGateway } from './user.gateway';
import { ConfigService } from '@nestjs/config';
import { MessageService } from 'src/message/message.service';
import { EditUserDto } from './dto/editUserDto';
export declare class UserService {
    private readonly dbConnection;
    private userModel;
    private userGateway;
    private messageService;
    private configService;
    serviceKeypair: Keypair;
    constructor(dbConnection: MongoConnection, userModel: Model<UserDocument>, userGateway: UserGateway, messageService: MessageService, configService: ConfigService);
    getUserBalances(): Promise<number>;
    giveGift(userPubkey: string): Promise<void>;
    edit(user: UserDocument, editUserDto: EditUserDto): Promise<void>;
    status(): Promise<void>;
    activateReferral(user: UserDocument, customCode?: string): Promise<{
        refId: string;
    }>;
    generateReferralCode(): string;
    isValidReferralCode(code: string): boolean;
    checkReferralCodeAvailability(code: string): Promise<{
        available: boolean;
        reason: string;
    } | {
        available: boolean;
        reason?: undefined;
    }>;
    validateReferralCode(code: string): Promise<{
        valid: boolean;
        reason: string;
        code?: undefined;
    } | {
        valid: boolean;
        code: string;
        reason?: undefined;
    }>;
    applyReferralCode(user: UserDocument, code: string): Promise<{
        success: boolean;
        message: string;
        referrerUsername: string;
        expiresAt: Date;
    }>;
    removeReferral(user: UserDocument): Promise<{
        success: boolean;
        message: string;
    }>;
    handleReferral(publicKey: string, refCode: string): Promise<void>;
    calculateReferralFees(userId: Types.ObjectId, platformFee: number): Promise<void>;
    create(createUserDto: CreateUserDto): Promise<UserDocument>;
    findById(userId: ObjectId | Types.ObjectId): Promise<UserDocument | null>;
    updateBalanceAtomic(userId: ObjectId | Types.ObjectId, balanceChange: number, minimumBalance?: number): Promise<UserDocument | null>;
    findByPublicKey(publicKey: string, isForUserStats?: boolean): Promise<UserDocument | null>;
    findByUsernameLowerCase(usernameLowerCase: string): Promise<UserDocument | null>;
    getAllUsers(): Promise<UserDocument[]>;
    getAllUsersForFlesh(): Promise<UserDocument[]>;
    getAllUsersForAdmin(): Promise<UserDocument[]>;
    verifySignature(publicKey: string, signedMessage: Uint8Array): Promise<boolean>;
    verifyLedgerSingedTransaction(tx: Transaction): Promise<boolean>;
    balanceChangeNotify(user: UserDocument, amount: number): void;
    newWagerRaceStartNotify(remainingTime: number): Promise<void>;
    updateLastMessage(userId: ObjectId): Promise<void>;
    getCurrentDateAndTime(): Promise<{
        currentDate: number;
        currentTime: number;
        remainingTime: number;
    }>;
    getRandomInt(min: number, max: number): Promise<number>;
    delay(ms: number): Promise<unknown>;
    activateReferralBoost(publicKey: string): Promise<{
        success: boolean;
        message: string;
        user: {
            publicKey: string;
            username: string;
            hasReferralBoost: boolean;
            referralBoostActivatedAt: Date;
        };
    }>;
    deactivateReferralBoost(publicKey: string): Promise<{
        success: boolean;
        message: string;
        user: {
            publicKey: string;
            username: string;
            hasReferralBoost: boolean;
        };
    }>;
    getReferralBoostUsers(): Promise<{
        success: boolean;
        users: {
            publicKey: string;
            username: string;
            totalReferred: number;
            totalSolReferred: number;
            referralBoostActivatedAt: Date;
        }[];
    }>;
}
