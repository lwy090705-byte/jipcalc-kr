import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://jipcalc-kr.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "부동산 계산소 — 임대수익률·대출이자·청약 가점 계산기",
    template: "%s | 부동산 계산소",
  },
  description:
    "상가·오피스텔·아파트 임대수익률, 대출이자·DSR, 청약 가점을 한 화면에서 3분 만에 계산하세요. 취득세·공실·레버리지까지 반영한 무료 부동산 계산기.",
  keywords: [
    "임대수익률 계산기",
    "부동산 수익률 계산",
    "대출이자 계산기",
    "DSR 계산기",
    "청약 가점 계산기",
    "청약 가점제",
    "오피스텔 수익률",
    "상가 수익률",
    "원리금균등",
    "원금균등",
  ],
  applicationName: "부동산 계산소",
  authors: [{ name: "부동산 계산소" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: "부동산 계산소",
    title: "부동산 계산소 — 임대수익률·대출이자·청약 가점 계산기",
    description:
      "취득세·공실·레버리지까지 반영한 임대수익률, 3가지 상환방식 대출이자·DSR, 84점 만점 청약 가점을 무료로 계산하세요.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "부동산 계산소 — 임대수익률·대출이자·청약 가점 계산기",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "부동산 계산소 — 임대수익률·대출이자·청약 가점 계산기",
    description: "상가·오피스텔 수익률부터 DSR, 청약 가점까지 한 화면에서 계산하는 무료 도구.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "7gbJU31IalRjKoasCauCZ1PNrxkvIF5_j7C6FMV9jw4",
    other: {
      "naver-site-verification": "6904af877c6ac57ca74e8c75073bff900f01096e",
    },
  },
  other: {
    "google-adsense-account": "ca-pub-3800755907918334",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1b3f",
};

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "부동산 계산소",
  url: SITE_URL,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web",
  inLanguage: "ko-KR",
  description:
    "임대수익률, 대출이자·DSR, 청약 가점을 계산하는 무료 부동산 계산기. 취득세·공실률·레버리지를 반영합니다.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
  publisher: { "@type": "Organization", name: "부동산 계산소", email: "lwy090705@gmail.com" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
