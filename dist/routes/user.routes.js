"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("../controller/user.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const role_middleware_1 = require("../middlewares/role.middleware");
const router = express_1.default.Router();
router.post('/register', user_controller_1.register);
router.post('/', user_controller_1.login);
router.get("/dashboard", auth_middleware_1.verifyJWT, role_middleware_1.isAdmin, (req, res) => {
    res.json({ message: "Welcome Admin!" });
});
exports.default = router;
