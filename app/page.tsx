import { getAllUsers } from "@/lib/users";
import { Suspense } from "react";

export async function GetUsers(){
  const users = await getAllUsers();

  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          <p>{user.id}</p>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default function Page() {

  return (
    <div>
      this is the fking main page
    </div>
  );
}