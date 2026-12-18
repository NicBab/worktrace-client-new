import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StoreProvider } from "./StoreProvider";
import { AppToaster } from "@/components/ui/AppToaster";
import { AppearanceInitializer } from "./AppearanceInitializer";
import "./globals.css";
export const metadata: Metadata = {
  title: "WorktraceOS",
  description: "Field service operations",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-density="default" data-accent="indigo">
      <body>
        <StoreProvider>
          <AppearanceInitializer />
          {children}
          <AppToaster />
        </StoreProvider>
      </body>
    </html>
  );
}
