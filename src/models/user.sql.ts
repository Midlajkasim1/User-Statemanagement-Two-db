import { DataType, DataTypes } from "sequelize";
import { sequelize } from "../config/db.pg";

export const UserSQL = sequelize.define('User',{
    id:{
        type:DataTypes.INTEGER, autoIncrement:true,primaryKey:true,allowNull:false
    },
    name:DataTypes.STRING,
    email:{type:DataTypes.STRING,unique:true},
    password:DataTypes.STRING,
    role:{type:DataTypes.STRING,defaultValue:'user'}
},{
    tableName:'users',
    timestamps:false
}
)