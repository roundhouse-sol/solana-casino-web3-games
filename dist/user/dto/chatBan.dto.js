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
exports.ChatBanListItemDto = exports.ChatUnbanRequestDto = exports.ChatBanRequestDto = void 0;
const class_validator_1 = require("class-validator");
class ChatBanRequestDto {
}
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
    __metadata("design:type", String)
], ChatBanRequestDto.prototype, "publicKey", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^(1|3|5|20|100|permanent)$/),
    __metadata("design:type", String)
], ChatBanRequestDto.prototype, "duration", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 200),
    __metadata("design:type", String)
], ChatBanRequestDto.prototype, "reason", void 0);
exports.ChatBanRequestDto = ChatBanRequestDto;
class ChatUnbanRequestDto {
}
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/),
    __metadata("design:type", String)
], ChatUnbanRequestDto.prototype, "publicKey", void 0);
exports.ChatUnbanRequestDto = ChatUnbanRequestDto;
class ChatBanListItemDto {
}
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChatBanListItemDto.prototype, "publicKey", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChatBanListItemDto.prototype, "username", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ChatBanListItemDto.prototype, "permanent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], ChatBanListItemDto.prototype, "endsAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ChatBanListItemDto.prototype, "reason", void 0);
exports.ChatBanListItemDto = ChatBanListItemDto;
//# sourceMappingURL=chatBan.dto.js.map