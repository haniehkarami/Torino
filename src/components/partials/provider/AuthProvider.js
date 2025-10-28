"use client";

import Loader from "@/components/atoms/Loader";
import { useGetUserData } from "@/core/services/queries";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthProvider({ children }) {
  const router = useRouter();
  const { data, isPending } = useGetUserData();

  useEffect(() => {
    if (!isPending && !data?.data) router.push("/");
  }, [isPending, data, router]);

  if ((isPending))
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader />
      </div>
    );

  return <div>{children}</div>;
}
