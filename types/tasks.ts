import { RowDataPacket } from "mysql2";

export interface Task extends RowDataPacket {
    id: number;
    user_id: number;
    details: string | null;
    status: "pending" | "in-progress" | "completed";
    task_date: string | null;
    type: "daily" | "custom";
    created_at: Date;
    updated_at: Date;
}

export interface CustomTaskSummary extends RowDataPacket {
    id: number;
    details: string | null;
    task_date: string | null;
}

export interface TaskDate extends RowDataPacket{
    task_date: string;
}