"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUserMongo = exports.updateUserMongo = exports.findUserBySqlIdMongo = exports.findUserByEmailMongo = exports.createUserMongo = void 0;
const user_mongo_1 = require("../models/user.mongo");
const createUserMongo = (data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield new user_mongo_1.UserMongo(data).save();
});
exports.createUserMongo = createUserMongo;
const findUserByEmailMongo = (email) => {
    return user_mongo_1.UserMongo.findOne({ email });
};
exports.findUserByEmailMongo = findUserByEmailMongo;
//update
const findUserBySqlIdMongo = (sqlId) => {
    return user_mongo_1.UserMongo.findOne({ sqlId });
};
exports.findUserBySqlIdMongo = findUserBySqlIdMongo;
const updateUserMongo = (mongoId, data) => __awaiter(void 0, void 0, void 0, function* () {
    // Check if email exists for another user
    const existingUser = yield user_mongo_1.UserMongo.findOne({ email: data.email, _id: { $ne: mongoId } });
    if (existingUser) {
        throw new Error("Email already exists");
    }
    // Update user
    return user_mongo_1.UserMongo.findByIdAndUpdate(mongoId, data, { new: true });
});
exports.updateUserMongo = updateUserMongo;
const deleteUserMongo = (mongoId) => user_mongo_1.UserMongo.findByIdAndDelete(mongoId);
exports.deleteUserMongo = deleteUserMongo;
