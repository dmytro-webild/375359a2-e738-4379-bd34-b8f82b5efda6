import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Poppins } from "next/font/google";



export const metadata: Metadata = {
  title: 'Recheio\'s Lanchonete & Pizzaria | O sabor de verdade',
  description: 'A melhor pizza, pastéis e tapiocas da cidade. Qualidade, rapidez e preço acessível. Peça agora pelo WhatsApp!',
  openGraph: {
    "title": "Recheio's Lanchonete & Pizzaria",
    "description": "O sabor mais recheado da cidade.",
    "siteName": "Recheio's Lanchonete & Pizzaria",
    "type": "website"
  },
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${poppins.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
