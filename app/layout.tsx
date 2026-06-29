import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "下小田中4丁目 夏休み子ども大学",
  description:
    "下小田中4丁目町会が開催する、小学生向けの夏休み学習イベントです。電子工作教室・プログラミング教室を開催します。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
