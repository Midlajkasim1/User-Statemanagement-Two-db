import { createUserMongo, findUserByEmailMongo } from "../repositories/user.repository.mongo";
import { createUserSQL, findUserByEmailSQL } from "../repositories/user.repository";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (data: any) => {
  const hashed = await bcrypt.hash(data.password, 10);
  const role = data.role ||'user'
  const sqlUser = await createUserSQL({ ...data, password: hashed });

  const mongoUser = await createUserMongo({
    ...data,
    password: hashed,
    sqlId: sqlUser.get("id"),
    role
  });

  const payload = {
    id: mongoUser._id,
    email: mongoUser.email,
    role: mongoUser.role,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET!, {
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
};
//login
export const loginUser = async (email: string, password: string) => {
  let user: any = await findUserByEmailSQL(email);

  if (!user) {
    user = await findUserByEmailMongo(email);
    if (!user) {
      throw new Error("User not found");
    }
  }

  const hashedPassword = user.get ? user.get("password") : user.password;

  const isMatch = await bcrypt.compare(password, hashedPassword);
  if (!isMatch) {
    throw new Error("Invalid password");
  }

  const payload = {
    id: user.id || user._id,
    email: user.email,
    role: user.role,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: "1d" });

  return {
    user: {
      id: payload.id,
            name: user.get ? user.get("name") : user.name, 

      email: user.email,
      role: user.role,
    },
    token,
  };
};
