"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation"
import { useState, useEffect } from "react";

export default function Profile() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [username, setUsername] = useState("");
    const [data, setDate] = useState("");
    const [id, setId] = useState(-1);
    
    useEffect(() => {
        (async() => {
            const id = Number(searchParams.get("id"));
            setId(id);
            const response = await fetch(`/api/profile?id=${id}`);
            const data = await response.json();

            console.log("data: ", data);

            //Some kind of error message
            if (data.hasOwnProperty("msg")) {
                router.push("/login");
            }
             
            setUsername(data.username);
            setDate(data.createdAt);
        })()
    }, [])

    if (username === "") return <div>Loading...</div>
    return (<div className="w-screen h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center justify-center w-1/3 h-1/2 bg-white rounded-lg shadow-xl shadow-gray-300">
            <Image className="bg-violet-0 rounded-full" alt="profile picture" width={128} height={128} src="/pfp.png"/>
            <h1 className="text-xl">Welcome back <strong>{username}</strong></h1>
        </div>
    </div>)
}