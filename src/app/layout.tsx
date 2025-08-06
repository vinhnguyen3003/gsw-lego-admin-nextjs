import type { Metadata } from "next";

import "@/styles/index.css";

export const metadata: Metadata = {
  title: "Pod Bricks - Admin",
  description: "Admin - Your LEGO, Your Style!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-work-sans antialiased">{children}</body>
    </html>
  );
}
