"use client";
import { useSelector, useDispatch } from "react-redux";
import { selectUser, logout } from "@/redux/userSlice";
import { redirect } from "next/navigation";
import Link from "next/link";

export default function UserHome() {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();

  if (!user) redirect("/");

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1>Hello, {user?.name}</h1>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>
      <div className="mt-4 space-x-4">
        <button onClick={() => dispatch(logout())} className="bg-red-600 text-white p-2 rounded">
          Logout
        </button>
        <Link href="/profile" className="bg-blue-600 text-white p-2 rounded">
          Go Profile
        </Link>
      </div>
    </div>
  );
}
