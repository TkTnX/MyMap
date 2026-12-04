import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/shared/lib/utils";
import { CountrySidebar, Header, Navbar } from "@/widgets";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const font = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Map | Ваши мечты там",
  description: "Визуальный дневник путешествий",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="ru"
      className={cn(
        "h-full",
        "antialiased",
        font.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body className="min-h-full flex flex-col text-text">
        <div className="flex ">
          <Navbar />
          <div className="flex flex-col flex-1 relative">
            <Header />
            {children}
          </div>
          <CountrySidebar />
        </div>
      </body>
    </html>
  );
}
