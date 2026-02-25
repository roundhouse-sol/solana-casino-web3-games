/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose/types/inferschematype" />
import { ConfigService } from '@nestjs/config';
import { Model, Connection as MongoConnection } from 'mongoose';
import { UserDocument } from 'src/user/user.schema';
import { UserService } from 'src/user/user.service';
import { CreateMessageDto } from './dto/createMessage.dto';
import { MessageGateway } from './message.gateway';
import { Message, MessageDocument } from './message.schema';
import { FavouriteMessage, FavouriteMessageDocument } from './favourite-message.schema';
import { StarMessageDto } from './dto/starMessage.dto';
export declare class MessageService {
    private readonly dbConnection;
    private messageModel;
    private favouriteMessageModel;
    private messageGateway;
    private userService;
    private configService;
    constructor(dbConnection: MongoConnection, messageModel: Model<MessageDocument>, favouriteMessageModel: Model<FavouriteMessageDocument>, messageGateway: MessageGateway, userService: UserService, configService: ConfigService);
    getLast(): Promise<Omit<import("mongoose").Document<unknown, {}, MessageDocument> & Message & import("mongoose").Document<any, any, any> & {
        _id: import("mongoose").Types.ObjectId;
    }, never>[]>;
    getFavouriteMsgs(user: UserDocument): Promise<(import("mongoose").Document<unknown, {}, FavouriteMessageDocument> & FavouriteMessage & import("mongoose").Document<any, any, any> & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    create(user: UserDocument, crateMessageDto: CreateMessageDto): Promise<void>;
    starMessage(user: UserDocument, starMessageDto: StarMessageDto): Promise<void>;
    deleteMessage(messageId: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
