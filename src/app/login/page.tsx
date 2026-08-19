"use client";
import { useRouter } from 'next/navigation';
import { useForm, SubmitHandler } from "react-hook-form";
import { useState } from "react";
type input = {
  nama: string;
  password: string;
};
export default function Login() {
  const router = useRouter();
  const [dataku, setDataku] = useState("");
  const { register, handleSubmit, watch, formState: errors } = useForm<input>()

  // 2. Fungsi ini khusus dijalankan saat tombol submit diklik
  const onSubmit: SubmitHandler<input> = async (data) => {
    console.log("Data saat submit:", data);
    if (data.nama === "") {
      return alert("Nama tidak boleh kosong");
      router.push("/login");
    }
    await fetch("/api/post", {
      method: "POST",
      body: JSON.stringify({ title: data.nama })
    })
    router.push("/kasir/dashboardpesanan");
    router.refresh();
  };

  return (
    <div>
      <h1>InI MENU LOGIN</h1>
      <h1>{dataku}</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="p-2 flex flex-col gap-2">
        <input {...register("nama")} type="text" placeholder="Nama" />
        <input {...register("password")} type="password" placeholder="Password" />
        <button type="submit" className="bg-red-500 px-2 py-1 hover:bg-red-300 active:bg-green-500" >Login</button>
      </form>
    </div>
  )
}

