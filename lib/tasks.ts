import { db } from "@/config/db"
import type { CustomTaskSummary, Task } from "@/types/tasks";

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

export async function getCustomTasks(userId: number): Promise<CustomTaskSummary[]> {
    const [tasks] = await db.execute<CustomTaskSummary[]>(
        `SELECT id, details, DATE_FORMAT(task_date, '%Y-%m-%d') AS task_date
         FROM tasks
         WHERE user_id = ?
         AND type = 'custom'
         ORDER BY task_date DESC, id DESC`,
        [userId]
    );

    return tasks;
}


export async function getTaskDetails(
    userId: number,
    date: string
): Promise<Task | null> {
    const [tasks] = await db.execute<Task[]>(
        `SELECT *
         FROM tasks
         WHERE user_id = ?
         AND task_date = ?
         AND type = 'daily'
         LIMIT 1`,
        [userId, date]
    );

    return tasks[0] ?? null;
}

export async function getCustomTaskById(
    userId: number,
    taskId: number
): Promise<CustomTaskSummary | null> {
    const [tasks] = await db.execute<CustomTaskSummary[]>(
        `SELECT id, details, DATE_FORMAT(task_date, '%Y-%m-%d') AS task_date
         FROM tasks
         WHERE user_id = ?
         AND id = ?
         AND type = 'custom'
         LIMIT 1`,
        [userId, taskId]
    );

    return tasks[0] ?? null;
}