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
const mongodb_1 = require("mongodb");
const dotenv = __importStar(require("dotenv"));
dotenv.config();
async function addReferralBoostFields() {
    const mongoUri = process.env.MONGODB_URL;
    if (!mongoUri) {
        console.error('MONGODB_URL not found in environment variables');
        process.exit(1);
    }
    const client = new mongodb_1.MongoClient(mongoUri);
    try {
        await client.connect();
        console.log('Connected to MongoDB');
        const db = client.db();
        const usersCollection = db.collection('users');
        const result = await usersCollection.updateMany({ hasReferralBoost: { $exists: false } }, { $set: { hasReferralBoost: false } });
        console.log(`Updated ${result.modifiedCount} users with hasReferralBoost: false`);
        const boostedUsers = await usersCollection
            .find({ hasReferralBoost: true })
            .toArray();
        console.log(`Found ${boostedUsers.length} users with referral boost enabled`);
        if (boostedUsers.length > 0) {
            console.log('Boosted users:');
            boostedUsers.forEach((user) => {
                console.log(`- ${user.username || user.publicKey} (${user.publicKey})`);
            });
        }
    }
    catch (error) {
        console.error('Error:', error);
    }
    finally {
        await client.close();
        console.log('Disconnected from MongoDB');
    }
}
addReferralBoostFields().catch(console.error);
//# sourceMappingURL=add-referral-boost-fields.js.map