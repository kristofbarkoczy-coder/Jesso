export const metadata = {
  title: "Jesso",
  description: "Produktivitás alkalmazás"
};

export default function RootLayout({ children }) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
