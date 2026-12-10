import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { KitchenStoreProvider } from "@/context/KitchenStoreContext";

const syne = localFont({
  src: "./fonts/syne-latin.woff2",
  weight: "600 800",
  variable: "--font-syne",
});

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 700",
  variable: "--font-jakarta",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "500 700",
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "BRO'S KITCHEN — Bold Taste. Bold Experience.",
  description:
    "Freshly made rice & noodles, packed with flavour in every single bite. Public brand showcase and frontend business management demonstration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="bg-grain min-h-full flex flex-col selection:bg-[#FF5A1F] selection:text-white">
        <ThemeProvider>
          <KitchenStoreProvider>{children}</KitchenStoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
