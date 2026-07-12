import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Nexora Tech Solutions | IT Software Company",
  description:
    "Nexora Tech Solutions delivers custom software development, cloud engineering, AI solutions, and IT consulting for businesses worldwide.",
  keywords: [
    "IT company",
    "software development",
    "web development",
    "cloud solutions",
    "AI development",
    "IT consulting",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
