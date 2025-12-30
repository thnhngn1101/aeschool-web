import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import { LanguageProvider } from "@/app/context/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const serifFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "600", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className={`${serifFont.variable} font-serift`}>
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      
      </body>
    </html>
  );
}

