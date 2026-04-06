import type { Metadata } from "next";
import { Literata, Rubik } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ShopProvider } from "@/components/providers/shop-provider";
import { SITE_NAME, SITE_URL } from "@/lib/data";

import "./globals.css";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin", "cyrillic"],
});

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Купить диван в интернет-магазине divan-online",
  description:
    "Каталог диванов, кресел и мебели для дома. Быстрый заказ, блог, личный кабинет и удобная доставка.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "divan-online | интернет-магазин мебели",
    description:
      "Диваны, кресла, пуфы и мебель для дома. Подбор дивана, акции и оформление заказа онлайн.",
    siteName: SITE_NAME,
    url: SITE_URL,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={rubik.variable + " " + literata.variable}>
      <body>
        <ShopProvider>
          <Header />
          <main className="page-shell">{children}</main>
          <Footer />
        </ShopProvider>
      </body>
    </html>
  );
}
