import express from 'express';
import { login, register } from '../controller/user.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { isAdmin } from '../middlewares/role.middleware';

const router = express.Router();

router.post('/register',register);
router.post('/',login)
router.get("/dashboard", verifyJWT, isAdmin, (req, res) => {
  res.json({ message: "Welcome Admin!" });
});
export default router;
