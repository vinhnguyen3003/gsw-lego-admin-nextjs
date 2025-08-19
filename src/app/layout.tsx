import "@/styles/index.css";

import type { Metadata } from "next";
import { ReactNode } from "react";

import { AppContextProvider } from "@/contexts/app/app.context";

export const metadata: Metadata = {
  title: "Pod Bricks - Admin",
  description: "Admin - Your LEGO, Your Style!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className="font-work-sans antialiased">
        <AppContextProvider>{children}</AppContextProvider>
      </body>
    </html>
  );
}
