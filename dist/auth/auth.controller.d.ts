import { User } from 'src/user/user.schema';
type AuthMessage = {
    msg: string;
};
export declare class AuthController {
    constructor();
    login(req: any): AuthMessage;
    state(req: any): {
        authenticated: boolean;
        user: User | {};
    };
    logout(req: any): AuthMessage;
}
export {};
