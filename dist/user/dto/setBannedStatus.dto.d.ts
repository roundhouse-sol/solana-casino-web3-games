import { Types } from 'mongoose';
export declare class SetBannedStatusDto {
    userId: Types.ObjectId;
    nextStatus: boolean;
}
