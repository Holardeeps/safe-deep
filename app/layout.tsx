import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "SafeDep",
  description: "Internship excercise",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`bg-[#e3eeeb59] scroll-smooth`}
      >
        {children}
      </body>
    </html>
  );
}
