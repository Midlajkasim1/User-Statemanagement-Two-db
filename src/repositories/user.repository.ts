import { UserSQL } from "../models/user.sql";

export const createUserSQL = async (data:any)=>{
    console.log("data is stored")

    return await UserSQL.create(data);
}

export const findUserByEmailSQL = (email: string) => {
  return UserSQL.findOne({ where: { email } });
};

//update
export const findUserByIdSQL = (id: number) => UserSQL.findByPk(id);

export const updateUserSQL = (id: number, data: { name: string; email: string }) =>
  UserSQL.update(data, { where: { id } });

export const deleteUserSQL = (id: number) => UserSQL.destroy({ where: { id } });
