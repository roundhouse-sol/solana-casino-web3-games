"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminGuard = exports.ValidUserGuard = exports.UnAuthenticatedGuard = exports.AuthenticatedGuard = exports.SignedMessageAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
let SignedMessageAuthGuard = class SignedMessageAuthGuard extends (0, passport_1.AuthGuard)('signedMessage') {
    async canActivate(context) {
        const result = (await super.canActivate(context));
        const request = context.switchToHttp().getRequest();
        await super.logIn(request);
        return result;
    }
};
SignedMessageAuthGuard = __decorate([
    (0, common_1.Injectable)()
], SignedMessageAuthGuard);
exports.SignedMessageAuthGuard = SignedMessageAuthGuard;
let AuthenticatedGuard = class AuthenticatedGuard {
    async canActivate(context) {
        const req = context.switchToHttp().getRequest();
        return req.isAuthenticated();
    }
};
AuthenticatedGuard = __decorate([
    (0, common_1.Injectable)()
], AuthenticatedGuard);
exports.AuthenticatedGuard = AuthenticatedGuard;
let UnAuthenticatedGuard = class UnAuthenticatedGuard {
    async canActivate(context) {
        const req = context.switchToHttp().getRequest();
        return !req.isAuthenticated();
    }
};
UnAuthenticatedGuard = __decorate([
    (0, common_1.Injectable)()
], UnAuthenticatedGuard);
exports.UnAuthenticatedGuard = UnAuthenticatedGuard;
let ValidUserGuard = class ValidUserGuard {
    async canActivate(context) {
        var _a;
        const req = context.switchToHttp().getRequest();
        let isValid = true;
        if (!req.isAuthenticated() || !(req === null || req === void 0 ? void 0 : req.user)) {
            isValid = false;
        }
        if ((_a = req.user) === null || _a === void 0 ? void 0 : _a.bannedStatus) {
            isValid = false;
        }
        return isValid;
    }
};
ValidUserGuard = __decorate([
    (0, common_1.Injectable)()
], ValidUserGuard);
exports.ValidUserGuard = ValidUserGuard;
let AdminGuard = class AdminGuard {
    async canActivate(context) {
        var _a;
        const req = context.switchToHttp().getRequest();
        let isValid = true;
        if (!req.isAuthenticated() || !(req === null || req === void 0 ? void 0 : req.user)) {
            isValid = false;
        }
        if (!((_a = req.user) === null || _a === void 0 ? void 0 : _a.isAdmin)) {
            isValid = false;
        }
        return isValid;
    }
};
AdminGuard = __decorate([
    (0, common_1.Injectable)()
], AdminGuard);
exports.AdminGuard = AdminGuard;
//# sourceMappingURL=signedMessage.guard.js.map