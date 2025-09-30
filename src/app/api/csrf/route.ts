import { NextRequest, NextResponse } from "next/server";
import { NextApiRequest, NextApiResponse } from "next";
import crypto from "crypto";

export default function GET(req: NextApiRequest, res: NextApiResponse) {
    const token = crypto.randomBytes(32).toString("hex");

    res.setHeader("Set-Cookie", `csrf_token=${token}; HttpOnly; SamSite=Strict; Secure`);
    res.status(200).json({csrfToken: token});
    
    return res;
}