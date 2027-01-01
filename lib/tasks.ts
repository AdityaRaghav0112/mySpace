import { db } from "@/config/db"
import type { Task } from "@/types/tasks";
import { ResultSetHeader } from "mysql2";

//sidebar dates
export async function getTasksDates(userId: number): Promise<Task[]> {
    const [tasks] = await db.execute<Task[]>(
        `SELECT DISTINCT DATE_FORMAT(task_date, '%Y-%m-%d') AS task_date
       FROM tasks
       WHERE user_id = ? AND task_date IS NOT NULL
       ORDER BY task_date DESC`,
        [userId]
    );

    return tasks;
}