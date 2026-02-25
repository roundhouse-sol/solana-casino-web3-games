import { CoinflipGameService } from './coinflip-game.serivce';
import { CurrentUsersInfoDto } from './dto/currentUsersInfo.dto';
import { BotConfigParamsDto } from './dto/botConfigParamsDto.dto';
import { AdrenalineModeDto } from './dto/adrenalineMode.dto';
export declare class CoinflipGameController {
    private gameService;
    constructor(gameService: CoinflipGameService);
    setBotConfig(req: any, botconfigParams: BotConfigParamsDto): Promise<void>;
    getBotMaxValue(): Promise<number>;
    getRecentRounds(adrenalineModeDto: AdrenalineModeDto): Promise<import("./coinflip.schema").ICoinflipInfo[]>;
    getCurrentRound(adrenalineModeDto: AdrenalineModeDto): Promise<import("./coinflip.schema").ICoinflipInfo>;
    getUserCoinflipInfo(currentUsersInfoDto: CurrentUsersInfoDto): Promise<import("../interfaces/coinflipgame.interface").ICoinflipGame[]>;
}
