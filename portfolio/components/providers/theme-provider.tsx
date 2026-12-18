"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import React from "react";
import type { ThemeProviderProps as NextThemesProviderProps } from "next-themes";

interface ThemeProviderProps extends React.PropsWithChildren {
  attribute?: NextThemesProviderProps["attribute"];
  defaultTheme?: string;
  enableSystem?: boolean;
}

export function ThemeProvider({
  children,
  attribute = "class",
  defaultTheme = "dark",
  enableSystem = true,
  ...props
}: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute={attribute}
      defaultTheme={defaultTheme}
      enableSystem={enableSystem}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
