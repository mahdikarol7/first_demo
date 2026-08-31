import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { CartProvider } from "@/components/cart/CartContext"
import { SessionProvider } from "@/components/auth/SessionProvider"
import { Toaster } from "sonner"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "NOVA Leather | کیف و کفش چرم طبیعی لوکس",
    template: "%s | NOVA Leather",
  },
  description: "فروشگاه آنلاین NOVA Leather - کیف و کفش چرم طبیعی با کیفیت بالا، طراحی مدرن و ارسال رایگان",
  keywords: ["چرم", "کیف", "کفش", "لوکس", "فروشگاه آنلاین", "چرم طبیعی"],
  authors: [{ name: "NOVA Leather" }],
  creator: "NOVA Leather",
  publisher: "NOVA Leather",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "http://localhost:3000",
    siteName: "NOVA Leather",
    title: "NOVA Leather | کیف و کفش چرم طبیعی لوکس",
    description: "فروشگاه آنلاین NOVA Leather - کیف و کفش چرم طبیعی با کیفیت بالا",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "NOVA Leather",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA Leather",
    description: "کیف و کفش چرم طبیعی لوکس",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FDFBF7" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1A1A" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${inter.variable} ${playfair.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col bg-cream-50 text-black-900">
        <SessionProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1 pt-16 lg:pt-20">{children}</main>
            <Footer />
          </CartProvider>
        </SessionProvider>
        <Toaster
          position="bottom-left"
          theme="light"
          className="toaster-group"
          toastOptions={{
            classNames: {
              toast: "bg-cream-50 border border-leather-200 text-black-900 rounded-xl shadow-luxury",
              description: "text-leather-600",
              actionButton: "bg-black-900 text-cream-50 hover:bg-leather-900",
              cancelButton: "text-leather-600 hover:text-black-900",
            },
          }}
        />
      </body>
    </html>
  )
}