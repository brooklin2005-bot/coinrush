"use client";

import { ReactNode } from "react";
import { useMiniApp } from "../providers/MiniAppProvider";

export function SafeArea({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { context, isReady } = useMiniApp();

  if (!isReady || !context) {
    return <div className={className}>{children}</div>;
  }

  const insets = context.client?.safeAreaInsets;

  return (
    <div
      className={className}
      style={{
        paddingTop: insets?.top ?? 0,
        paddingBottom: insets?.bottom ?? 0,
        paddingLeft: insets?.left ?? 0,
        paddingRight: insets?.right ?? 0,
      }}
    >
      {children}
    </div>
  );
}
