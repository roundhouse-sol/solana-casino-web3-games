"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setWinningRate100 = exports.getWinningRate100 = exports.setWinningRate050 = exports.getWinningRate050 = exports.setWinningRate025 = exports.getWinningRate025 = exports.setWinningRate010 = exports.getWinningRate010 = exports.setWinningRate005 = exports.getWinningRate005 = exports.setMinHouseBotLimit = exports.getMinHouseBotLimit = exports.setHouseBotBalance = exports.getHouseBotBalance = exports.checkHouseBotBalance = exports.DEFAULT_WINNING_RATE_100 = exports.DEFAULT_WINNING_RATE_050 = exports.DEFAULT_WINNING_RATE_025 = exports.DEFAULT_WINNING_RATE_010 = exports.DEFAULT_WINNING_RATE_005 = exports.DEFAULT_MIN_HOUSE_BOT_LIMIT = void 0;
const web3_js_1 = require("@solana/web3.js");
let houseBotBalance = 0;
let minHouseBotLimit = 0;
let winningRate005 = 0;
let winningRate010 = 0;
let winningRate025 = 0;
let winningRate050 = 0;
let winningRate100 = 0;
exports.DEFAULT_MIN_HOUSE_BOT_LIMIT = 50 * web3_js_1.LAMPORTS_PER_SOL;
exports.DEFAULT_WINNING_RATE_005 = 95;
exports.DEFAULT_WINNING_RATE_010 = 90;
exports.DEFAULT_WINNING_RATE_025 = 85;
exports.DEFAULT_WINNING_RATE_050 = 80;
exports.DEFAULT_WINNING_RATE_100 = 75;
const checkHouseBotBalance = async (connection) => {
    const balance = 0;
    (0, exports.setHouseBotBalance)(balance);
};
exports.checkHouseBotBalance = checkHouseBotBalance;
const getHouseBotBalance = () => {
    return houseBotBalance;
};
exports.getHouseBotBalance = getHouseBotBalance;
const setHouseBotBalance = (value) => {
    houseBotBalance = value;
};
exports.setHouseBotBalance = setHouseBotBalance;
const getMinHouseBotLimit = () => {
    return minHouseBotLimit;
};
exports.getMinHouseBotLimit = getMinHouseBotLimit;
const setMinHouseBotLimit = (value) => {
    minHouseBotLimit = value;
};
exports.setMinHouseBotLimit = setMinHouseBotLimit;
const getWinningRate005 = () => {
    return winningRate005;
};
exports.getWinningRate005 = getWinningRate005;
const setWinningRate005 = (value) => {
    winningRate005 = value;
};
exports.setWinningRate005 = setWinningRate005;
const getWinningRate010 = () => {
    return winningRate010;
};
exports.getWinningRate010 = getWinningRate010;
const setWinningRate010 = (value) => {
    winningRate010 = value;
};
exports.setWinningRate010 = setWinningRate010;
const getWinningRate025 = () => {
    return winningRate025;
};
exports.getWinningRate025 = getWinningRate025;
const setWinningRate025 = (value) => {
    winningRate025 = value;
};
exports.setWinningRate025 = setWinningRate025;
const getWinningRate050 = () => {
    return winningRate050;
};
exports.getWinningRate050 = getWinningRate050;
const setWinningRate050 = (value) => {
    winningRate050 = value;
};
exports.setWinningRate050 = setWinningRate050;
const getWinningRate100 = () => {
    return winningRate100;
};
exports.getWinningRate100 = getWinningRate100;
const setWinningRate100 = (value) => {
    winningRate100 = value;
};
exports.setWinningRate100 = setWinningRate100;
//# sourceMappingURL=config.js.map