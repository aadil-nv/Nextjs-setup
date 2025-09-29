"use client";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { registerUser, selectLoading, selectError } from "@/redux/userSlice";
import { useRouter } from "next/navigation";
import { useAuthRedirect } from "@/hooks/useAuthRedirect";

export default function Signup() {
  useAuthRedirect();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(result)) router.push("/user");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col max-w-sm mx-auto mt-10 space-y-4">
      <input type="text" placeholder="Name"
        value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input type="email" placeholder="Email"
        value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password"
        value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button disabled={loading} type="submit" className="bg-blue-600 text-white p-2 rounded">
        {loading ? "Loading..." : "Signup"}
      </button>
      {error && <p className="text-red-500">{error}</p>}
    </form>
  );
}
