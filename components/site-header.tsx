import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell flex h-[62px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label="부동산 계산소 홈">
          <span className="brand-mark" aria-hidden>
            집
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-extrabold tracking-[-0.03em] text-[#0b1b3f]">부동산 계산소</span>
            <span className="text-[10.5px] font-medium tracking-[0.02em] text-[#8a94ab]">수익률 · 대출 · 청약</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-[13px] font-semibold text-[#43506d] sm:flex" aria-label="주요 메뉴">
          <Link href="/#calculator" className="hover:text-[#0b1b3f]">
            계산기
          </Link>
          <Link href="/guide/rental-yield" className="hover:text-[#0b1b3f]">
            임대수익률 가이드
          </Link>
          <Link href="/guide/loan" className="hover:text-[#0b1b3f]">
            대출 가이드
          </Link>
          <Link href="/guide/cheongyak" className="hover:text-[#0b1b3f]">
            청약 가이드
          </Link>
          <Link href="/about" className="hover:text-[#0b1b3f]">
            소개
          </Link>
        </nav>
        <Link href="/#calculator" className="btn btn-primary desktop-only px-4 py-2 text-[13px]">
          계산 시작
        </Link>
        <Link href="/#calculator" className="text-[12.5px] font-bold text-[#8a6526] sm:hidden">
          계산기 →
        </Link>
      </div>
    </header>
  );
}
