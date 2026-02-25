import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Socket, Server } from 'socket.io';
import { IdentityEnum, UserSkillInfo } from './user.schema';
export interface IUserDailyStatus {
    minesCount: number;
    mines3SolPayoutCount?: number;
    mines3SolPayoutTarget?: number;
    mines3SolPayoutAchieved?: boolean;
    minesWinOneSolBet: boolean;
    minesOneSolBetCount: number;
    minesClaimedGift: boolean;
    diceCount: number;
    diceWinCountInRow: number;
    diceWinOneSolBet: boolean;
    diceOneSolBetCount: number;
    diceClaimedGift: boolean;
    diceWinStreakAchieved?: boolean;
    flipCount: number;
    flipWinCountInRow: number;
    flipWinOneSolBet: boolean;
    flipOneSolBetCount: number;
    flipClaimedGift: boolean;
    flipWinStreakAchieved?: boolean;
    targetGameCount: number;
    targetWinCountInRow: number;
    claimableMarkedAt?: Date;
    claimedAt?: Date;
    arenaWagerAmount?: number;
    arenaClaimedCount?: number;
    currentTaskIndex?: number;
    tasksCompleteStatus?: boolean;
    wagerSol?: number;
    levelTasks?: string[];
}
export interface IUpdateFleshStatus {
    nftCount?: number;
    currentLevel?: number;
    currentTaskIndex?: number;
    tasksCompleteStatus?: boolean;
    levelTasks?: string[];
    skills?: UserSkillInfo[];
    wagerSol?: number;
    winningSol?: number;
    playedCount?: number;
    winInRowCount?: number;
    loseInRowCount?: number;
    boughtTicketCount?: number;
    lastUpdatedTime?: number;
}
export declare class UserGateway implements OnGatewayConnection, OnGatewayDisconnect {
    server: Server;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleSubscribeToProfile(client: Socket, _id: string): void;
    updateOnlineUserCountNotify(onlineUserCount: number): void;
    newWagerRaceStartNotify(remainingTime: number): void;
    balanceChangeNotify(_id: Object, balance: number, options?: {
        fromDeposit: boolean;
    }): void;
    dailyRewardsNotify(_id: Object, amount: number): void;
    boughtTicketsNotify(_id: Object, price: number, boughtTickets: number[][]): void;
    userDailyStatusNotify(_id: Object, dailyStatus: IUserDailyStatus): void;
    sendSelectedItem(_id: Object, selectedItem: number): Promise<void>;
    sendSelectedCard(_id: Object, selectedItem: number): Promise<void>;
    getChance(_id: Object, isSpin: boolean): Promise<void>;
    setIdentityNotify(_id: Object, identity: IdentityEnum): void;
    updateFleshStatusNotify(_id: Object, updatedFleshSatus: IUpdateFleshStatus, isDelayed?: boolean): void;
    fleshPayoutNotify(_id: Object, fleshAmount: number, txHash: string, luckyWagerNFT?: {
        level: number;
        txHash: string;
    }): void;
    withdrawalNotify(_id: Object, isSuccessful: boolean, errMsg: string, txHash: string): void;
}
