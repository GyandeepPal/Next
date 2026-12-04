import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./componant/Navbar";
import Footer1 from "./componant/Footer1";





const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "facebook Connect with my friend",
  description: "That is a socile media platform we are using as ",
};

export default function RootLayout({ children }) {
  return (
    <html
     
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <page/>
        <Footer1/>

      </body>
    </html>
  );
}


