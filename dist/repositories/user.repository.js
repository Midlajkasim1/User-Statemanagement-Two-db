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
exports.deleteUserSQL = exports.updateUserSQL = exports.findUserByIdSQL = exports.findUserByEmailSQL = exports.createUserSQL = void 0;
const user_sql_1 = require("../models/user.sql");
const createUserSQL = (data) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("data is stored");
    return yield user_sql_1.UserSQL.create(data);
});
exports.createUserSQL = createUserSQL;
const findUserByEmailSQL = (email) => {
    return user_sql_1.UserSQL.findOne({ where: { email } });
};
exports.findUserByEmailSQL = findUserByEmailSQL;
//update
const findUserByIdSQL = (id) => user_sql_1.UserSQL.findByPk(id);
exports.findUserByIdSQL = findUserByIdSQL;
const updateUserSQL = (id, data) => user_sql_1.UserSQL.update(data, { where: { id } });
exports.updateUserSQL = updateUserSQL;
const deleteUserSQL = (id) => user_sql_1.UserSQL.destroy({ where: { id } });
exports.deleteUserSQL = deleteUserSQL;
