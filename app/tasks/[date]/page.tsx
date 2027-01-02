import { Suspense } from "react";
import { getTaskDetails } from "@/lib/tasks";

type Props = {
    params: Promise<{ date: string }>;
};

export default function TaskPage({ params }: Props) {
    return (
        <Suspense fallback={<p>Loading tasks...</p>}>
            <TaskContent params={params} />
        </Suspense>
    );
}

async function TaskContent({ params }: Props) {
    const { date } = await params;
    const task = await getTaskDetails(1, date);

    return (
        <div className="min-h-screen flex justify-center">
            <div className="w-full max-w-6xl">
                <h1 className="font-semibold text-gray-600">
                    Tasks for {date}
                </h1>

                <div className="mt-7 rounded-xl border-2 border-gray-200 p-5">
                    {task ? (
                        <p>{task.details || "No notes added yet."}</p>
                    ) : (
                        <p className="text-gray-400">
                            No daily workspace found for this date.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}