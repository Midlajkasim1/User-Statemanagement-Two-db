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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const user_repository_mongo_1 = require("../repositories/user.repository.mongo");
const user_repository_1 = require("../repositories/user.repository");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const registerUser = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const hashed = yield bcrypt_1.default.hash(data.password, 10);
    const role = data.role || 'user';
    const sqlUser = yield (0, user_repository_1.createUserSQL)(Object.assign(Object.assign({}, data), { password: hashed }));
    const mongoUser = yield (0, user_repository_mongo_1.createUserMongo)(Object.assign(Object.assign({}, data), { password: hashed, sqlId: sqlUser.get("id"), role }));
    const payload = {
        id: mongoUser._id,
        email: mongoUser.email,
        role: mongoUser.role,
    };
    const token = jsonwebtoken_1.default.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "1d",
    });
    return {
        user: {
            id: mongoUser._id,
            name: mongoUser.name,
            email: mongoUser.email,
            role: mongoUser.role,
        },
        token,
    };
});
exports.registerUser = registerUser;
//login
const loginUser = (email, password) => __awaiter(void 0, void 0, void 0, function* () {
    let user = yield (0, user_repository_1.findUserByEmailSQL)(email);
    if (!user) {
        user = yield (0, user_repository_mongo_1.findUserByEmailMongo)(email);
        if (!user) {
            throw new Error("User not found");
        }
    }
    // For SQL use .get(), for Mongo direct property
    const hashedPassword = user.get ? user.get("password") : user.password;
    const isMatch = yield bcrypt_1.default.compare(password, hashedPassword);
    if (!isMatch) {
        throw new Error("Invalid password");
    }
    // Create JWT
    const payload = {
        id: user.id || user._id,
        email: user.email,
        role: user.role,
    };
    const token = jsonwebtoken_1.default.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" });
    return {
        user: {
            id: payload.id,
            name: user.get ? user.get("name") : user.name,
            email: user.email,
            role: user.role,
        },
        token,
    };
});
exports.loginUser = loginUser;
