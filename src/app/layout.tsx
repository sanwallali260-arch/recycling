import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Recycling Awareness",
  description: "Promoting eco-friendly recycling habits",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-green-50 text-gray-900">
        <header className="bg-green-600 text-white p-4 flex justify-between">
          <h1 className="font-bold text-xl">♻️ Recycling Awareness</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/tips" className="hover:underline">Tips</Link>
            <Link href="/locations" className="hover:underline">Locations</Link>
            <Link href="/about" className="hover:underline">About</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
