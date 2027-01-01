import { db } from "@/config/db"
import type { User } from "@/types/user";
import type { ResultSetHeader } from "mysql2";

export async function getAllUsers(): Promise<User[]>{
    const [users] = await db.execute<User[]>(
        "select id, name, email, created_at from users");
    return users;
}

export async function createUser(
    name: string,
    email: string,
    passwordHash: string,
): Promise<number>{
    const [result] = await db.execute<ResultSetHeader>("insert into users(name, email, password_hash) values (?, ?, ?)", [name, email, passwordHash]);

    return result.insertId;
}

export async function deleteUser( id: number): Promise<boolean>{
    const [result] = await db.execute<ResultSetHeader>("delete from users where id = ?", [id]);

    return result.affectedRows > 0;
}

export async function editUser(
    name: string,
    email: string,
    id: number): Promise<boolean>{
    const [result] = await db.execute<ResultSetHeader>("update users set name = ?, email = ? where id = ?", [name, email, id])

    return result.affectedRows > 0;
}