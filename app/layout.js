import { Geist, Newsreader } from "next/font/google";
import "./globals.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Sidebar from "./components/layout/Sidebar";
import EndingMark from "./components/landing/EndingMark";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
});

export const metadata = {
  title: "ClipNotes",
  description: "Your personal video learning workspace.",
};

export default function RootLayout({ children }) {
  const loggedIn = false;

  return (
    <html lang="en">
      <body className={`${geist.variable} ${newsreader.variable}`}>
        <div className="flex min-h-screen">
          { loggedIn &&
            <Sidebar />
          }
          <div className="min-w-0 flex-1">
            <Navbar />
            <main>{children}</main>
            <EndingMark />
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}