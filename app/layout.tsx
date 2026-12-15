import type { Metadata } from "next";
import localFont from "next/font/local";
import { Toaster } from "sonner";
import "./globals.css";

// Шрифты лежат в репозитории (app/fonts), а не скачиваются с Google Fonts при каждой сборке.
// Те же шрифты из github.com/google/fonts (лицензия OFL, тексты в app/fonts/licenses),
// урезаны до латиницы и кириллицы (как было в subsets) плюс знак ₽, один woff2 на шрифт.
const inter = localFont({
  src: [
    {
      path: "./fonts/Inter-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    {
      path: "./fonts/JetBrainsMono-Variable.woff2",
      weight: "100 800",
      style: "normal",
    },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Набор Слова - Современный тренажёр печати",
  description:
    "Изучайте быструю печать с современным дизайном. Достигните скорости 60+ слов в минуту с точностью 95%.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              fontSize: "16px",
            },
            duration: 4000,
          }}
        />
      </body>
    </html>
  );
}
