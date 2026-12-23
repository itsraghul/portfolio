"use client";

import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "next-themes";
import React from "react";

const AppProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
};

export default AppProvider;
