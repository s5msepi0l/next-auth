import { NextRequest, NextResponse } from "next/server";
import { NextApiRequest } from "next";

export const users = [
  { id: 100, username: "bob", password: "password123", admin: false, createdAt: 1758619750586 }
]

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