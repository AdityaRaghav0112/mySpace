import { getAllUsers } from "@/lib/users";
import CreateUserModel from "@/components/users/createUserModel";
import { deleteUserAction } from "./actions";
import { Suspense } from "react";

async function UsersContent() {
    const users = await getAllUsers();

    return (
        <div className="min-h-screen bg-gray-950 text-white p-6 md:p-10">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold">Users</h1>
                        <p className="text-gray-400 mt-2">
                            Manage your registered users.
                        </p>
                    </div>

                    <span className="bg-blue-600/20 text-blue-400 px-4 py-2 rounded-lg text-sm">
                        Total Users: {users.length}
                    </span>
                </div>

                {/* <button className="bg-blue-700/40 px-5 py-2 rounded-xl hover:scale-110 duration-100 my-5">create new user</button> */}

                <CreateUserModel />

                {/* Table */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-800/70 text-gray-300 text-sm">
                                <tr>
                                    <th className="px-6 py-4">ID</th>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Created At</th>
                                    <th className="px-6 py-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-800">
                                {users.length > 0 ? (
                                    users.map((user) => (
                                        <tr
                                            key={user.id}
                                            className="hover:bg-gray-800/50 transition-colors"
                                        >
                                            <td className="px-6 py-4 text-gray-400">
                                                #{user.id}
                                            </td>

                                            <td className="px-6 py-4 font-medium">
                                                {user.name}
                                            </td>

                                            <td className="px-6 py-4 text-gray-400">
                                                {user.email}
                                            </td>

                                            <td className="px-6 py-4 text-gray-400">
                                                {user.created_at
                                                    ? new Date(user.created_at).toLocaleDateString("en-IN")
                                                    : "—"}
                                            </td>

                                            <td className="px-6 py-4 flex gap-2">
                                                <form action={deleteUserAction.bind(null, user.id)}>
                                                    <button
                                                        type="submit"
                                                        className="rounded-lg bg-red-600/20 px-3 py-2 text-red-400 hover:bg-red-600/30"
                                                    >
                                                        Delete
                                                    </button>
                                                </form>
                                                {/* <form action={deleteUserAction.bind(null, user.id)}>
                                                    <button
                                                        type="submit"
                                                        className="rounded-lg bg-green-600/20 px-3 py-2 text-green-400 hover:bg-green-600/30"
                                                    >
                                                        Edit
                                                    </button>
                                                </form> */}

                                                <CreateUserModel user={user}/>

                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="text-center py-12 text-gray-500"
                                        >
                                            No users found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default function Page() {
    return (
        <Suspense fallback={<p className="p-6">Loading users...</p>}>
            <UsersContent />
        </Suspense>
    );
}