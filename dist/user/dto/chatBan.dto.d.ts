export declare class ChatBanRequestDto {
    publicKey: string;
    duration: string;
    reason?: string;
}
export declare class ChatUnbanRequestDto {
    publicKey: string;
}
export declare class ChatBanListItemDto {
    publicKey: string;
    username?: string;
    permanent: boolean;
    endsAt?: string;
    reason?: string;
}
