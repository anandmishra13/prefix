"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { usePermissions } from "@/app/PermissionsProvider";
import SpinnerLoader from "@/components/SpinnerLoader";

/**
 * Wraps a component with a permission check.
 * @param WrappedComponent – the page/component to guard
 * @param permission – one of your Permission enum values, e.g. "app.productorder:read"
 */
export function withPermission<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  permission: string,
): React.FC<P> {
  const Guarded: React.FC<P> = (props) => {
    const { permissionsLoaded, hasPermission } = usePermissions();
    const router = useRouter();

    useEffect(() => {
      if (
        permissionsLoaded &&
        !hasPermission(...(permission.split(":") as [string, string]))
      ) {
        router.replace("/productOrder");
      }
    }, [permissionsLoaded, hasPermission, router]);

    if (!permissionsLoaded) {
      return (
        <div>
          <SpinnerLoader open={true} />
        </div>
      );
    }
    return <WrappedComponent {...props} />;
  };

  Guarded.displayName = `withPermission(${
    WrappedComponent.displayName ?? WrappedComponent.name ?? "Component"
  })`;
  return Guarded;
}
