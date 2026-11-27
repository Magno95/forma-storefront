"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export function StoreFrame({ header, children }: { header: ReactNode; children: ReactNode }) {
  const path = usePathname();
  if (path === "/it" || path === "/it/") return <>{children}</>;
  return <>{header}<main>{children}</main></>;
}
