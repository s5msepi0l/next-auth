"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Login() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [csrfToken, setCsrfToken] = useState("");

    useEffect(() => {
        (async() => {
            const request = await fetch("/api/csrf", { credentials: "include" });
            const data = await request.json();
            setCsrfToken(data.csrfToken);
        })()
    }, [])

    const handleSubmit = async (event: any) => {
        event.preventDefault();
        console.log(event.target);


        const response = await fetch(`/api/login`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-Token": csrfToken
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                }),
                credentials: "include"
            });

        const data = await response.json();

        console.log("data: ", data);
        if (data.id != -1) router.push(`/profile?id=${data.id}`)

    }

    return (<div className="w-screen h-screen flex items-center justify-center align-middle bg-gray-50">
        <form 
            className="
            w-1/4
            h-1/3
            flex flex-col 
            items-center
            justify-around
            align-middle
            bg-white
            shadow-2xl
            shadow-gray-200
            rounded-md
            "
            onSubmit={handleSubmit}>
            
            <h1 className="font-bold font-mono text-3xl text-gray-50 bg-violet-500 p-2 rounded-2xl shadow-lg shadow-violet-300">Login</h1>

            <div className="flex flex-col w-3/4">
                <label className="ml-4 text-gray-900 text-lg font-mono text-left" htmlFor="username">Username</label>
                <input onChange={(e) => setUsername(e.target.value)} type="text" placeholder="Username" className="pl-2 border-gray-300 border-2 w-full rounded-lg" name="username"/>
            </div>

            <div className="flex flex-col w-3/4">
                <label className="ml-4 text-gray-900 text-lg font-mono" htmlFor="password">Password</label>
                <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="pl-2 border-gray-300 border-2 w-full rounded-lg" name="password"/>
            </div>

            <button className= "text-gray-50  w-3/4 h-9 rounded-lg font-bold hover:bg-violet-600 active:bg-violet-700 font-mono text-xl bg-violet-500 shadow-lg shadow-violet-3" 
            type="submit"
            >Login</button>
        </form>
    </div>)
}