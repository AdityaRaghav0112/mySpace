import "server-only";
import mysql from 'mysql2/promise';

export const db = mysql.createPool({
    host: process.env.DB_SERVER,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})


try{
    const connection = await db.getConnection();
    console.log("database connected");
    connection.release();
} catch(e){
    console.log("an error occured:", e);
}