import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  preload: false,
});

export const metadata = {
  title: {
    default: "VideoCall: face to face, browser to browser",
    template: "%s · VideoCall",
  },
  description:
    "Video calls that open in a browser tab. Pick a room ID, share it, and start talking. No account, no download.",
};

export const viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
