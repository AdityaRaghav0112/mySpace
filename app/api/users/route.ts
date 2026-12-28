import { db } from "@/config/db";
import { NextResponse } from "next/server";

export async function GET(){
    try{
        const [users] = await db.execute("select id, name, email from users");
        return NextResponse.json({users});
    } catch(e){
        console.error("an error occured:", e);
        return NextResponse.json({error: "an error occured"}, {status: 500});
    }
}