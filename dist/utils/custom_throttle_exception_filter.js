"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomThrottleExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const throttler_1 = require("@nestjs/throttler");
let CustomThrottleExceptionFilter = class CustomThrottleExceptionFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const retryAfter = response.getHeader('Retry-After') || 60;
        const status = exception.getStatus();
        response.status(status).json({
            message: `Please wait ${retryAfter}s and then try again.`,
            statusCode: status,
            error: exception.message,
        });
    }
};
CustomThrottleExceptionFilter = __decorate([
    (0, common_1.Catch)(throttler_1.ThrottlerException)
], CustomThrottleExceptionFilter);
exports.CustomThrottleExceptionFilter = CustomThrottleExceptionFilter;
//# sourceMappingURL=custom_throttle_exception_filter.js.map