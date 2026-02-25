"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
let onlineUsers = [];
let UserGateway = class UserGateway {
    handleConnection(client) {
        if (!onlineUsers.includes(client === null || client === void 0 ? void 0 : client.id)) {
            onlineUsers.push(client === null || client === void 0 ? void 0 : client.id);
        }
        this.server.emit('updateOnlineUserCount', onlineUsers.length);
    }
    handleDisconnect(client) {
        onlineUsers = onlineUsers.filter((socketId) => socketId !== (client === null || client === void 0 ? void 0 : client.id));
        this.server.emit('updateOnlineUserCount', onlineUsers.length);
    }
    handleSubscribeToProfile(client, _id) {
        client.join(_id);
    }
    updateOnlineUserCountNotify(onlineUserCount) {
        this.server.emit('updateOnlineUserCount', onlineUserCount);
    }
    newWagerRaceStartNotify(remainingTime) {
        this.server.emit('newWagerRaceStart', remainingTime);
    }
    balanceChangeNotify(_id, balance, options) {
        this.server
            .to(_id.toString())
            .emit('balanceChange', balance, !!(options === null || options === void 0 ? void 0 : options.fromDeposit));
    }
    dailyRewardsNotify(_id, amount) {
        this.server.to(_id.toString()).emit('dailyRewards', amount);
    }
    boughtTicketsNotify(_id, price, boughtTickets) {
        this.server.to(_id.toString()).emit('boughtTickets', price, boughtTickets);
    }
    userDailyStatusNotify(_id, dailyStatus) {
        this.server.to(_id.toString()).emit('updateUserDailyStatus', dailyStatus);
    }
    async sendSelectedItem(_id, selectedItem) {
        this.server.to(_id.toString()).emit('selectedItem', selectedItem);
    }
    async sendSelectedCard(_id, selectedItem) {
        this.server.to(_id.toString()).emit('selectedCard', selectedItem);
    }
    async getChance(_id, isSpin) {
        this.server.to(_id.toString()).emit('getChance', isSpin);
    }
    setIdentityNotify(_id, identity) {
        this.server.to(_id.toString()).emit('setIdentity', identity);
    }
    updateFleshStatusNotify(_id, updatedFleshSatus, isDelayed) {
        this.server
            .to(_id.toString())
            .emit('updateFleshStatus', updatedFleshSatus, Boolean(isDelayed));
    }
    fleshPayoutNotify(_id, fleshAmount, txHash, luckyWagerNFT) {
        this.server.to(_id.toString()).emit('fleshPayout', {
            fleshAmount,
            txHash,
            luckyWagerNFT
        });
    }
    withdrawalNotify(_id, isSuccessful, errMsg, txHash) {
        this.server.to(_id.toString())
            .emit('withdrawalNotify', isSuccessful, errMsg, txHash);
    }
};
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], UserGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('subscribeToProfile'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, String]),
    __metadata("design:returntype", void 0)
], UserGateway.prototype, "handleSubscribeToProfile", null);
UserGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({ namespace: 'user', cors: true })
], UserGateway);
exports.UserGateway = UserGateway;
//# sourceMappingURL=user.gateway.js.map