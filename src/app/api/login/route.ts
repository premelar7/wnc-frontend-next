import { NextResponse } from "next/server";
import api from "@/lib/axios";

export async function POST(req: Request) {
    const { email, password } = await req.json();

    if (!email || !password) {
        return NextResponse.json({ message: "Missing credentials" }, { status: 400 });
    }

    const login = await api.post("/api/v1/login", { email, password });
    if (login.data.status === 'success') {
        const res = NextResponse.json({ ok: true });
        res.cookies.set({
            name: "session",
            value: login.data.data.accessToken,
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });
        return res;
    } else {
        return NextResponse.json({ message: "API Error" }, { status: 400 });
    }
}
