"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const passport_1 = __importDefault(require("passport"));
const express_session_1 = __importDefault(require("express-session"));
const connect_redis_1 = __importDefault(require("connect-redis"));
const common_1 = require("@nestjs/common");
const heroku_ssl_redirect_1 = __importDefault(require("heroku-ssl-redirect"));
const config_1 = require("@nestjs/config");
const custom_throttle_exception_filter_1 = require("./utils/custom_throttle_exception_filter");
const express_1 = require("express");
const redis_1 = require("./utils/redis");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        logger: ['error'],
    });
    const config = app.get(config_1.ConfigService);
    const PORT = config.get('PORT') || 3030;
    const RedisStore = (0, connect_redis_1.default)(express_session_1.default);
    const sessionMiddleware = (0, express_session_1.default)({
        secret: config.get('SESSION_SECRET'),
        resave: false,
        rolling: true,
        saveUninitialized: true,
        store: new RedisStore({ client: redis_1.RedisClient }),
        cookie: {
            maxAge: 2 * 86400 * 1000,
        },
    });
    app.useGlobalFilters(new custom_throttle_exception_filter_1.CustomThrottleExceptionFilter());
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        stopAtFirstError: true,
    }));
    app.enableCors({ credentials: true });
    app.use((0, heroku_ssl_redirect_1.default)());
    app.setGlobalPrefix('api');
    app.use(sessionMiddleware);
    app.use(passport_1.default.initialize());
    app.use(passport_1.default.session());
    app.use((0, express_1.json)({ limit: '10mb' }));
    app.use((0, express_1.urlencoded)({ extended: true, limit: '10mb' }));
    await app.listen(PORT, () => console.log('🎉 APP HAS STARTED'));
}
bootstrap();
//# sourceMappingURL=main.js.map