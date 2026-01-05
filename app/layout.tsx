import "./globals.css";
import type { Metadata } from "next";
import { Topbar } from "@/components/Topbar";
import { StoreProvider } from "@/components/StoreProvider";
import { ToastProvider } from "@/components/ToastProvider";

export const metadata: Metadata = {
  title: "RPG-Productivity",
  description: "RPG Life Tracker для продуктивности"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <StoreProvider>
          <ToastProvider>
            <Topbar />
            <main className="mx-auto w-full max-w-7xl px-6 py-6">{children}</main>
          </ToastProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
