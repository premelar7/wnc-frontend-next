"use client";

import { useState } from "react";

export default function Dashboard() {
    const [loading, setLoading] = useState(false);

    async function onLogout() {
        setLoading(true);
        try {
            const res = await fetch("/api/logout", {
                method: "GET",
            });

            if (res.ok) {
                window.location.href = "/login";
            } else {
                alert("Invalid credentials");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen grid place-items-center p-6">
            <div className="max-w-xl w-full rounded-2xl border bg-white shadow p-8">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="mt-2 text-gray-600">Protected content</p>
                <button
                    onClick={onLogout}
                    disabled={loading}
                    className="mt-6 inline-block px-4 py-2 rounded-xl bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-60 active:scale-95 transition"
                >
                    {loading ? "Logging out..." : "Log out"}
                </button>
            </div>
        </main>
    );
}
