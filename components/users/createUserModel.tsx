"use client";

import { useState } from "react";
import { createUserAction, editUserAction } from "@/app/users/actions";

type UserData = {
    id: number;
    name: string;
    email: string;
};

type Props = {
    user?: UserData;
};

export default function CreateUserModel({ user }: Props) {
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const name = formData.get("name");
        const email = formData.get("email");
        const password = formData.get("password");

        console.log({ name, email, password });
    }

    return (
        <>
            {/* Button that opens the modal */}
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="bg-blue-700/40 px-5 py-2 rounded-xl hover:scale-105 duration-100"
            >
                {user ? "Edit User" : "Create New User"}
            </button>

            {/* Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
                    <div className="w-full max-w-md rounded-xl border border-gray-700 bg-gray-900 p-6 text-white">

                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-semibold">
                                {user ? "update info" : "create new user"}
                            </h2>

                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="text-gray-400 hover:text-white"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Form */}
                        <form action={user ? editUserAction : createUserAction} className="space-y-4">
                            {user && <input type="hidden" name="id" value={user.id}></input>}
                            <div>
                                <label className="mb-2 block text-sm">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter name"
                                    defaultValue={user?.name ?? ""}
                                    className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 outline-none"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    defaultValue={user?.email ?? ""}
                                    placeholder="Enter email"
                                    className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 outline-none"
                                />
                            </div>

                            {!user && (<div>
                                <label className="mb-2 block text-sm">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter password"
                                    className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 outline-none"
                                />
                            </div>)}

                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="rounded-lg bg-gray-700 px-4 py-2"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="rounded-lg bg-blue-600 px-4 py-2"
                                >
                                    {user? "Update" : "create new user"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}