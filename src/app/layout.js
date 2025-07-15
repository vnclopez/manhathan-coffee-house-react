import "./globals.css";

export const metadata = {
  title: "Manhathan - Coffee House",
  description: "Landpage da Manhathan Coffee House",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}
