import { RowDataPacket } from "mysql2";

export interface Task extends RowDataPacket {
    id: number;
    user_id: number;
    details: string;
    status: "pending" | "in-progress" | "completed";
    task_date: string | null;
    created_at: Date;
    updated_at: Date;
}