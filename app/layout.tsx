import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Surfside Breakfast & Gyro",
  description: "Boardwalk-friendly ordering demo for Surfside Breakfast & Gyro"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
