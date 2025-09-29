"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { selectUser } from "@/redux/userSlice";

export const useAuthRedirect = (redirectIfLoggedIn: boolean = true) => {
  const user = useAppSelector(selectUser);
  const router = useRouter();

  useEffect(() => {
    if (user && redirectIfLoggedIn) {
      // If user is logged in, redirect to /user
      router.replace("/user");
    }
  }, [user, redirectIfLoggedIn, router]);
};
