import { NextRequest, NextResponse } from "next/server";
import { users } from "@/lib/sessions";

export async function POST(req: NextRequest) {
   const params  = req.nextUrl.searchParams;

    if (params.has("username") && params.has("password")) {
        const username = params.get("username");
        const password = params.get("password");

        let user = users.find(o => (o.username === username && o.password === password));
        
        if (user === undefined) return NextResponse.json({id: -1});

        return NextResponse.json({id: user.id});

    }
    
    return NextResponse.json({id: -1});
}