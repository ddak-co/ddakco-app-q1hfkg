import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "자산관리 시스템",
  description: "자산 등록, 분류, 배치 및 담당자 추적 시스템",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
