import { PublicKey } from '@solana/web3.js';
import { User } from 'src/user/user.schema';
import { UserService } from 'src/user/user.service';
interface IValidateUserProps {
    publicKey: PublicKey;
    signedMessage: Uint8Array;
    serializedTransaction: Uint8Array;
    isLedger: boolean;
    ref: string | null;
}
export declare class AuthService {
    private userService;
    constructor(userService: UserService);
    validateUser(props: IValidateUserProps): Promise<User | null>;
}
export {};
