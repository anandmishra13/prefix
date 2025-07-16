// hooks/useUnsavedChangesPrompt.ts

"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type UseUnsavedChangesPromptProps = {
  isFormChanged: boolean;
  onDiscard: () => void;
};

export function useUnsavedChangesPrompt({
  isFormChanged,
  onDiscard,
}: UseUnsavedChangesPromptProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [nextHref, setNextHref] = useState<string | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const beforeUnload = (e: BeforeUnloadEvent) => {
      if (!isFormChanged) return;
      e.preventDefault();
      e.returnValue = "";
    };

    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [isFormChanged]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");

      if (!anchor || !anchor.href) return;

      const href = anchor.getAttribute("href");
      const isInternal = href?.startsWith("/") && !href.startsWith("//");

      if (isInternal && isFormChanged && href !== pathname) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setNextHref(href);
        setShowPrompt(true);
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [isFormChanged, pathname]);

  const handleConfirmDiscard = () => {
    setShowPrompt(false);
    onDiscard();
    if (nextHref) {
      router.push(nextHref);
    }
  };

  const handleStay = () => {
    setShowPrompt(false);
  };

  return {
    showPrompt,
    handleConfirmDiscard,
    handleStay,
    triggerPrompt: (path: string) => {
      if (isFormChanged) {
        setNextHref(path);
        setShowPrompt(true);
      } else {
        router.push(path);
      }
    },
  };
}
