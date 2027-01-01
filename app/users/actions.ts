"use server";

import { createUser, deleteUser, editUser } from "@/lib/users";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

export async function createUserAction(formData: FormData) {
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    console.log({ name, email, password });

    if (!name || !email || password.length<8){
        throw new Error("Invalid details");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await createUser(name, email, passwordHash);

    revalidatePath("/users");
}

export async function deleteUserAction(id: number){
    if(!Number.isInteger(id) || id <= 0){
        throw new Error("invalid user id");
    }

    deleteUser(id);

    revalidatePath("/users");
}

export async function editUserAction(formData: FormData) {
    const id = Number(formData.get("id") ?? "");
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    if (!Number.isInteger(id) || id <= 0 || !name || !email) {
        throw new Error("Invalid details");
    }

    await editUser(name, email, id);

    revalidatePath("/users");
}