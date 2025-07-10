"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";

interface Permission {
  id: string;
  moduleName: string;
  action: string;
}

interface PermissionsContextType {
  permissionsLoaded: boolean;
  hasPermission: (module: string, action: string) => boolean;
}

const PermissionsContext = createContext<PermissionsContextType | null>(null);

export function PermissionsProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const [permissions, setPermissions] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      fetch("/api/users/permissions/list")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch permissions");
          return res.json();
        })
        .then((permList: Permission[]) => {
          const permSet = new Set(
            permList.map((p) => `${p.moduleName}:${p.action}`)
          );
          setPermissions(permSet);
        })
        .catch((err) => {
          console.error("Error loading permissions:", err);
        })
        .finally(() => {
          setLoaded(true);
        });
    }
  }, [status, session]);

  // helper to check permission
  const hasPermission = (module: string, action: string) =>
    permissions.has(`${module}:${action}`);

  // While loading permissions, children can show a spinner via this flag
  const contextValue: PermissionsContextType = {
    permissionsLoaded: loaded,
    hasPermission,
  };

  return (
    <PermissionsContext.Provider value={contextValue}>
      {children}
    </PermissionsContext.Provider>
  );
}

// Hook for consuming the permissions context
export function usePermissions(): PermissionsContextType {
  const ctx = useContext(PermissionsContext);
  if (!ctx) {
    throw new Error(
      "usePermissions must be used within a PermissionsProvider"
    );
  }
  return ctx;
}
