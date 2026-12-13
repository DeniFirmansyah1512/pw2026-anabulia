import "./globals.css";

export const metadata = {
  title: "Anabulia",
  description: "Grooming, penitipan, dan cek kesehatan kucing dan anjing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
