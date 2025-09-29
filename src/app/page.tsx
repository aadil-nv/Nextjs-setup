"use client";
import Link from "next/link";
import { useAppSelector } from "@/redux/hooks";
import { selectUser } from "@/redux/userSlice";
import { redirect } from "next/navigation";

export default function LandingPage() {
  const user = useAppSelector(selectUser);

  if (user) redirect("/user");

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1>Welcome to Nexium!</h1>
      <p>Please login or signup to continue.</p>
      <div className="space-x-4 mt-4">
        <Link href="/login">Login</Link>
        <Link href="/signup">Signup</Link>
      </div>
    </div>
  );
}
