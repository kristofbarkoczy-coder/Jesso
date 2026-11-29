import "./globals.css";

export const metadata = {
  title: "Jesso",
  description: "Modern produktivitási rendszer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
