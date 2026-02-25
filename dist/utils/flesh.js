"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkUserIdentity = exports.checkIsAvailableToSkipTier = exports.wagerValueToNftMint = exports.getWolfMultiplier = exports.getSkillLevel = void 0;
const web3_js_1 = require("@solana/web3.js");
const user_schema_1 = require("../user/user.schema");
const common_1 = require("@nestjs/common");
const dotenv = __importStar(require("dotenv"));
dotenv.config();
const getSkillLevel = (user, skill) => {
    let level = 0;
    if (user) {
        const userSkills = (user === null || user === void 0 ? void 0 : user.skills) || [];
        const targetSkill = userSkills.find((x) => x.skill == skill);
        if (targetSkill) {
            level = targetSkill.level;
        }
    }
    return level;
};
exports.getSkillLevel = getSkillLevel;
const getWolfMultiplier = (nftCount) => {
    if (nftCount >= 100) {
        return 2;
    }
    else if (nftCount >= 50 && nftCount < 100) {
        return 1.5;
    }
    else if (nftCount >= 25 && nftCount < 50) {
        return 1.25;
    }
    else if (nftCount >= 10 && nftCount < 25) {
        return 1.1;
    }
    else if (nftCount >= 5 && nftCount < 10) {
        return 1.05;
    }
    else if (nftCount >= 1 && nftCount < 5) {
        return 1;
    }
    else {
        return 0;
    }
};
exports.getWolfMultiplier = getWolfMultiplier;
const wagerValueToNftMint = (wagerValue) => {
    if (wagerValue === 0.05)
        return new web3_js_1.PublicKey('BaP8weJ514ctSpqmKrfFgMqU9MgQFzN6Asufverta5to');
    else if (wagerValue === 0.1)
        return new web3_js_1.PublicKey('3QgWeW2eDcnRFXW348xvzsgV5mCfyxDxo3DEqY26hiEw');
    else if (wagerValue === 0.25)
        return new web3_js_1.PublicKey('HiQbWRtJM7v9n15vkkrXyKGMH2mLMBoCutEsbsLUpSgr');
    else if (wagerValue === 0.5)
        return new web3_js_1.PublicKey('7qrjHrtZnwBG19uHfUrgQ2Sd2kvYAaFdPEkUut4RNNxJ');
    else if (wagerValue === 1)
        return new web3_js_1.PublicKey('9y6QnjCLw7S4zQxpEspyxMDJK395hWRveHx4nxhTeGt4');
};
exports.wagerValueToNftMint = wagerValueToNftMint;
const checkIsAvailableToSkipTier = (userLevel, nftCount) => {
    const nextLevel = userLevel + 1;
    let isAvailable = false;
    let targetNftCount = 1e9;
    if (nextLevel >= 1 && nextLevel <= 4) {
        targetNftCount = 1;
    }
    else if (nextLevel >= 5 && nextLevel <= 7) {
        targetNftCount = 2;
    }
    else if (nextLevel >= 8 && nextLevel <= 9) {
        targetNftCount = 3;
    }
    else if (nextLevel >= 10 && nextLevel <= 11) {
        targetNftCount = 5;
    }
    else if (nextLevel == 12) {
        targetNftCount = 6;
    }
    else if (nextLevel == 13) {
        targetNftCount = 8;
    }
    else if (nextLevel == 14) {
        targetNftCount = 10;
    }
    else if (nextLevel == 15) {
        targetNftCount = 12;
    }
    else if (nextLevel == 16) {
        targetNftCount = 14;
    }
    else if (nextLevel == 17) {
        targetNftCount = 17;
    }
    else if (nextLevel == 18) {
        targetNftCount = 20;
    }
    else if (nextLevel == 19) {
        targetNftCount = 25;
    }
    else if (nextLevel == 20) {
        targetNftCount = 30;
    }
    else if (nextLevel == 21) {
        targetNftCount = 35;
    }
    else if (nextLevel == 22) {
        targetNftCount = 40;
    }
    else if (nextLevel == 23) {
        targetNftCount = 50;
    }
    else if (nextLevel == 24) {
        targetNftCount = 60;
    }
    else if (nextLevel == 25) {
        targetNftCount = 70;
    }
    else if (nextLevel == 26) {
        targetNftCount = 80;
    }
    else if (nextLevel == 27) {
        targetNftCount = 90;
    }
    else if (nextLevel == 28) {
        targetNftCount = 100;
    }
    else if (nextLevel == 29) {
        targetNftCount = 110;
    }
    else if (nextLevel == 30) {
        targetNftCount = 120;
    }
    else if (nextLevel == 31) {
        targetNftCount = 150;
    }
    else if (nextLevel == 32) {
        targetNftCount = 200;
    }
    else if (nextLevel == 33) {
        targetNftCount = 250;
    }
    else if (nextLevel == 34) {
        targetNftCount = 300;
    }
    else if (nextLevel == 35) {
        targetNftCount = 400;
    }
    else if (nextLevel == 36) {
        targetNftCount = 500;
    }
    if (nftCount >= targetNftCount) {
        isAvailable = true;
    }
    return {
        isAvailable,
        targetNftCount,
    };
};
exports.checkIsAvailableToSkipTier = checkIsAvailableToSkipTier;
const checkUserIdentity = async (user) => {
    if (!((user === null || user === void 0 ? void 0 : user.identity) === user_schema_1.IdentityEnum.Leader ||
        (user === null || user === void 0 ? void 0 : user.identity) === user_schema_1.IdentityEnum.Fighter)) {
        throw new common_1.HttpException('Identity not set!', common_1.HttpStatus.FORBIDDEN);
    }
};
exports.checkUserIdentity = checkUserIdentity;
//# sourceMappingURL=flesh.js.map