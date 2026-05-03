"use client";
import { useState } from "react";
export default function Login (){
    const [nama,setNama] = useState("")
    const [password, setPassword] = useState("");
    function handleLogin(e){
        e.preventDefault();
    }
    return(<div className="flex flex-col gap-4 bg-white mt-5 my-5 pt-5 py-5 text-slate-900  w-64 h-70 p-3">

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <h1>ini Login page {nama}</h1>
        <label htmlFor="nama">Nama</label>
        <input value={nama} onChange ={(e)=> setNama(e.target.value)} id="nama" type="text" placeholder="Masukkan nama" className="border-2 rounded-x1 rounded-[5px]"></input>
        <label htmlFor="password">password</label>
        <input value={password} onChange ={(e)=>setPassword(e.target.value)}id="password" type="password" placeholder="masukan password 8 karakter" className="border-2 rounded-[5px]"></input>
        <button className="bg-blue-200 hover:bg-blue-700 active:bg-red-500 active:scale-95">Submit</button>
</form>


    </div>



    )
}