import { Op } from "sequelize";
import { UserSQL } from "../models/user.sql";
import * as mongoRepo from "../repositories/user.repository.mongo";
import * as sqlRepo from "../repositories/user.repository";

export const listUsers = async () => {
  const whereClause: any = {
    role: { [Op.ne]: "admin" },
  };



  const users = await UserSQL.findAll({
    attributes: ["id", "name", "email"],
    where: whereClause,
  });
  return users;
};


//update

export const updateUser = async (id: number, data: { name: string; email: string }) => {
  const sqlUser = await sqlRepo.findUserByIdSQL(id);
  if (!sqlUser) throw new Error("User not found in SQL");

  if (data.email !== sqlUser.get().email) {
    const existingUser = await sqlRepo.findUserByEmailSQL(data.email);
    if (existingUser) {
      throw new Error("Email already exists");
    }
  }

  const [updatedCount] = await sqlRepo.updateUserSQL(id, data);
  if (updatedCount === 0) throw new Error("Failed to update user in SQL");

  const mongoUser = await mongoRepo.findUserBySqlIdMongo(id);
  if (!mongoUser) throw new Error("User not found in Mongo");

  if (data.email !== mongoUser.email) {
    const existingMongoUser = await mongoRepo.findUserByEmailMongo(data.email);
    if (existingMongoUser && existingMongoUser._id.toString() !== mongoUser._id.toString()) {
      const oldData = sqlUser.get();
      await sqlRepo.updateUserSQL(id, { name: oldData.name, email: oldData.email });
      throw new Error("Email already exists");
    }
  }

  const mongoUpdated = await mongoRepo.updateUserMongo(mongoUser._id.toString(), data);
  if (!mongoUpdated) {
    const oldData = sqlUser.get();
    await sqlRepo.updateUserSQL(id, { name: oldData.name, email: oldData.email });
    throw new Error("Failed to update user in Mongo, rollback SQL done");
  }
};



export const deleteUser = async (id: number) => {
  const sqlUser = await sqlRepo.findUserByIdSQL(id);
  if (!sqlUser) throw new Error("User not found in SQL");

  const mongoUser = await mongoRepo.findUserBySqlIdMongo(id);
  if (!mongoUser) throw new Error("User not found in Mongo");

  const mongoDeleted = await mongoRepo.deleteUserMongo(mongoUser._id.toString());
  if (!mongoDeleted) throw new Error("Failed to delete user in Mongo");

  const sqlDeletedCount = await sqlRepo.deleteUserSQL(id);
  if (sqlDeletedCount === 0) {
    await mongoRepo.createUserMongo(mongoUser.toObject());
    throw new Error("Failed to delete user in SQL, rollback Mongo done");
  }
};
