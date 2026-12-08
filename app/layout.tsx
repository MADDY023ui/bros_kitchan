import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { KitchenStoreProvider } from "@/context/KitchenStoreContext";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
