import { Sequelize } from "sequelize";
import dotenv from 'dotenv'
dotenv.config()
export const sequelize = new Sequelize(
    process.env.PG_DB!,
    process.env.PG_USER!,
     process.env.PG_PASSWORD!,
     {
        host:'localhost',
        dialect:'postgres',
        logging:false
     }
    
);
export const connectPostgres = async()=>{
    try{
    await sequelize.authenticate()
    console.log("postgresql connected")
    }catch(err){
            console.error("PostgreSQL connection error", err);

        console.error(err)
    }
}