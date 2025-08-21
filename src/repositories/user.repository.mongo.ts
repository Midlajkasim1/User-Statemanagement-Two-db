import { UserMongo } from "../models/user.mongo";
export const createUserMongo = async (data:any)=>{
  return await new UserMongo(data).save();
}

export const findUserByEmailMongo = (email: string) => {
  return UserMongo.findOne({ email });
};

//update
export const findUserBySqlIdMongo = (sqlId: number) => {
  return UserMongo.findOne({ sqlId });
};

export const updateUserMongo = async (mongoId: string, data: { name: string; email: string }) => {
  const existingUser = await UserMongo.findOne({ email: data.email, _id: { $ne: mongoId } });
  if (existingUser) {
    throw new Error("Email already exists");
  }

  // Update user
  return UserMongo.findByIdAndUpdate(mongoId, data, { new: true });
};

export const deleteUserMongo = (mongoId: string) => UserMongo.findByIdAndDelete(mongoId);