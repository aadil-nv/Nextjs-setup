"use client";
import { useSelector } from "react-redux";
import { selectUser } from "@/redux/userSlice";
import { redirect } from "next/navigation";

export default function Profile() {
  const user = useSelector(selectUser);

  if (!user) redirect("/");

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1>Profile Page</h1>
      <p>Name: {user?.name}</p>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>
    </div>
  );
}
