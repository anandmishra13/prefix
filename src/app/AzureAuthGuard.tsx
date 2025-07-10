"use client";

import { useEffect } from "react";
import { useSession, signIn } from "next-auth/react";
import SpinnerLoader from "@/components/SpinnerLoader";

export default function AzureAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "loading") return;
    if (!session || !session.user?.email) {
      console.log("No session, redirecting...");
      signIn("azure-ad", { callbackUrl: "/" });
    } else {
    }
  }, [session, status]);

  if (status === "loading") return <SpinnerLoader open={true} />;

  return <>{session && session?.user ? children : <></>}</>;
}
