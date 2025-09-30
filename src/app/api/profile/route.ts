import { users } from "../login/route";

import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const params = req.nextUrl.searchParams;
    
    if (params.has("id")) {
        const id = Number(params.get("id"));

        let user = users.find(o => o.id === id );
        if (user === undefined) return NextResponse.json({msg: "No user found"});
        return NextResponse.json(user);
    }

    return NextResponse.json({msg: "Invalid request"});
}