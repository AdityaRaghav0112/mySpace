import { db } from "@/config/db"
import type { Task } from "@/types/tasks";
import { ResultSetHeader } from "mysql2";

export async function getOrCreateDailyTask(userId: number, date: string): Promise<Task> {
    await db.execute("insert into tasks (user_id, type, task_date) values (?, 'daily', ?) on duplicate key update id = LAST_INSERT_ID(id)", [userId, date]);

    const [tasks] = await db.execute<Task[]>("select * from tasks where user_id = ? and type = 'daily' and task_date = ? limit 1", [userId, date]);

    if (!tasks[0]) {
        throw new Error("Daily workspace could not be created or retrieved");

    }

    return tasks[0];
}

//sidebar dates
export async function getTasksDates(userId: number): Promise<Task[]> {
    const [tasks] = await db.execute<Task[]>(
        `SELECT DATE_FORMAT(task_date, '%Y-%m-%d') AS task_date
         FROM tasks
         WHERE user_id = ?
         AND type = 'daily'
         AND task_date IS NOT NULL
         ORDER BY task_date DESC`,
        [userId]
    );

    return tasks;
}

export async function getCustomTasks(userId: number): Promise<Task[]> {
    const [tasks] = await db.execute<Task[]>(
        `SELECT details, DATE_FORMAT(task_date, '%Y-%m-%d') AS task_date
         FROM tasks
         WHERE user_id = ?
         AND type = 'custom'
         AND task_date IS NOT NULL
         ORDER BY task_date DESC`,
        [userId]
    );

    return tasks;
}


export async function getTaskDetails(userId: number, date: string): Promise<Task[]> {
    const [details] = await db.execute<Task[]>(
        "select id, details from tasks where user_id = ? and task_date = ? order by created_at desc",
        [userId, date]
    );

    return details;
}