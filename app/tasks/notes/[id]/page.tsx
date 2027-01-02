import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getCustomTaskById } from "@/lib/tasks";

type Props = {
    params: Promise<{ id: string }>;
};

export default function CustomTaskPage({ params }: Props) {
    return (
        <Suspense fallback={<p>Loading task...</p>}>
            <CustomTaskContent params={params} />
        </Suspense>
    );
}

async function CustomTaskContent({ params }: Props) {
    await connection();

    const { id: rawId } = await params;
    const id = Number(rawId);

    if (!Number.isSafeInteger(id) || id <= 0) {
        notFound();
    }

    const task = await getCustomTaskById(1, id);

    if (!task) {
        notFound();
    }

    return (
        <div className="min-h-screen flex justify-center">
            <div className="w-full max-w-6xl">
                <h1 className="font-semibold text-gray-600">Custom task</h1>
                {task.task_date && (
                    <p className="mt-1 text-sm text-gray-400">{task.task_date}</p>
                )}
                <div className="mt-7 rounded-xl border-2 border-gray-200 p-5">
                    <p>{task.details || "No details added."}</p>
                </div>
            </div>
        </div>
    );
}
