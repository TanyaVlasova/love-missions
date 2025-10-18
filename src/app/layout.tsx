import cn from "classnames";
import localFont from "next/font/local";

import "./globals.css";

import type { Metadata } from "next";
import type { PropsWithChildren } from "react";

const somic = localFont({
  src: "./fonts/NTSomic-Regular.ttf",
});

export const metadata: Metadata = {
  title: "Love Missions",
};

export default function RootLayout({ children }: Readonly<PropsWithChildren>) {
  return (
    <html lang="ru">
      <body className={cn(somic.className)}>{children}</body>
    </html>
  );
}
