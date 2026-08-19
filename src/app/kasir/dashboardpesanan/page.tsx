"use client";
import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
export default function DashboardPesanan() {


    const [nama, setNama] = useState("");
    const [title, setTitle] = useState("");
    const router = useRouter();
    useEffect(() => {
        async function ambildata() {
            const response = await fetch("/api/post");
            const data = await response.json();
            setTitle(data.title)
            router.refresh();
        }
        ambildata();
        console.log(title)
    }, []);

    return (
        <div>
            <h1>INI MENU DASHBOARD PESANAN {title}</h1>
            <button onClick={async () => {
                const response = await fetch("/api/post", {
                    method: "DELETE",
                });
                const data = await response.json();
                console.log(data);
            }}>Delete</button>
        </div>
    );

}