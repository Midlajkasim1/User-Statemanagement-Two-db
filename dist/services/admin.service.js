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
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
exports.deleteUser = exports.updateUser = exports.listUsers = void 0;
const sequelize_1 = require("sequelize");
const user_sql_1 = require("../models/user.sql");
const mongoRepo = __importStar(require("../repositories/user.repository.mongo"));
const sqlRepo = __importStar(require("../repositories/user.repository"));
const listUsers = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (search = "") {
    const whereClause = {
        role: { [sequelize_1.Op.ne]: "admin" },
    };
    if (search.trim()) {
        whereClause.name = { [sequelize_1.Op.iLike]: `%${search}%` }; // Case-insensitive LIKE (Postgres)
        // If not using Postgres, use [Op.like]
    }
    const users = yield user_sql_1.UserSQL.findAll({
        attributes: ["id", "name", "email"],
        where: whereClause,
    });
    return users;
});
exports.listUsers = listUsers;
//update
const updateUser = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    const sqlUser = yield sqlRepo.findUserByIdSQL(id);
    if (!sqlUser)
        throw new Error("User not found in SQL");
    // Check if email already exists in other user
    if (data.email !== sqlUser.get().email) {
        const existingUser = yield sqlRepo.findUserByEmailSQL(data.email);
        if (existingUser) {
            throw new Error("Email already exists");
        }
    }
    const [updatedCount] = yield sqlRepo.updateUserSQL(id, data);
    if (updatedCount === 0)
        throw new Error("Failed to update user in SQL");
    const mongoUser = yield mongoRepo.findUserBySqlIdMongo(id);
    if (!mongoUser)
        throw new Error("User not found in Mongo");
    // Similarly check MongoDB for duplicate email except this user
    if (data.email !== mongoUser.email) {
        const existingMongoUser = yield mongoRepo.findUserByEmailMongo(data.email);
        if (existingMongoUser && existingMongoUser._id.toString() !== mongoUser._id.toString()) {
            // Rollback SQL update
            const oldData = sqlUser.get();
            yield sqlRepo.updateUserSQL(id, { name: oldData.name, email: oldData.email });
            throw new Error("Email already exists");
        }
    }
    // Update Mongo user
    const mongoUpdated = yield mongoRepo.updateUserMongo(mongoUser._id.toString(), data);
    if (!mongoUpdated) {
        const oldData = sqlUser.get();
        yield sqlRepo.updateUserSQL(id, { name: oldData.name, email: oldData.email });
        throw new Error("Failed to update user in Mongo, rollback SQL done");
    }
});
exports.updateUser = updateUser;
const deleteUser = (id) => __awaiter(void 0, void 0, void 0, function* () {
    // Get SQL user
    const sqlUser = yield sqlRepo.findUserByIdSQL(id);
    if (!sqlUser)
        throw new Error("User not found in SQL");
    // Get Mongo user linked by sqlId
    const mongoUser = yield mongoRepo.findUserBySqlIdMongo(id);
    if (!mongoUser)
        throw new Error("User not found in Mongo");
    // Delete Mongo user first (convert ObjectId to string)
    const mongoDeleted = yield mongoRepo.deleteUserMongo(mongoUser._id.toString());
    if (!mongoDeleted)
        throw new Error("Failed to delete user in Mongo");
    // Delete SQL user
    const sqlDeletedCount = yield sqlRepo.deleteUserSQL(id);
    if (sqlDeletedCount === 0) {
        // Rollback Mongo delete
        yield mongoRepo.createUserMongo(mongoUser.toObject());
        throw new Error("Failed to delete user in SQL, rollback Mongo done");
    }
});
exports.deleteUser = deleteUser;
