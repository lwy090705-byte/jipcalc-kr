import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[#e3e7f0] bg-white">
      <div className="shell py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="brand-mark" aria-hidden>
                집
              </span>
              <span className="text-[15px] font-extrabold tracking-[-0.03em] text-[#0b1b3f]">부동산 계산소</span>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-[#6b7690]">
              임대수익률·대출이자·DSR·청약 가점을 한곳에서 계산하는 무료 도구입니다. 회원가입 없이, 입력한 값을 서버로
              보내지 않고 브라우저 안에서만 계산합니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-6 text-[13px]">
            <div className="flex flex-col gap-2.5">
              <span className="text-[11px] font-bold tracking-[0.12em] text-[#a07f3f]">계산기</span>
              <Link href="/#calculator" className="text-[#43506d] hover:text-[#0b1b3f]">
                임대수익률 계산기
              </Link>
              <Link href="/#loan" className="text-[#43506d] hover:text-[#0b1b3f]">
                대출이자·DSR
              </Link>
              <Link href="/#cheongyak" className="text-[#43506d] hover:text-[#0b1b3f]">
                청약 가점
              </Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="text-[11px] font-bold tracking-[0.12em] text-[#a07f3f]">가이드</span>
              <Link href="/guide/rental-yield" className="text-[#43506d] hover:text-[#0b1b3f]">
                임대수익률 계산법
              </Link>
              <Link href="/guide/loan" className="text-[#43506d] hover:text-[#0b1b3f]">
                대출 상환방식 비교
              </Link>
              <Link href="/guide/cheongyak" className="text-[#43506d] hover:text-[#0b1b3f]">
                청약 가점 올리는 법
              </Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="text-[11px] font-bold tracking-[0.12em] text-[#a07f3f]">사이트</span>
              <Link href="/about" className="text-[#43506d] hover:text-[#0b1b3f]">
                서비스 소개·문의
              </Link>
              <Link href="/terms" className="text-[#43506d] hover:text-[#0b1b3f]">
                이용약관
              </Link>
              <Link href="/privacy" className="text-[#43506d] hover:text-[#0b1b3f]">
                개인정보처리방침
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-9 border-t border-[#eef1f6] pt-5 text-[11.5px] leading-relaxed text-[#8a94ab]">
          <p>
            본 사이트의 계산 결과는 입력값을 바탕으로 한 참고 자료이며, 세율·대출 조건·청약 기준은 개인 상황과 제도 변경에
            따라 달라질 수 있습니다. 계약·대출·청약 전에는 반드시 세무사, 금융기관, 한국부동산원 청약홈 등 공식 안내를
            확인하세요.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} 부동산 계산소 · 문의 lwy090705@gmail.com · 본 사이트는 광고를 통해 운영됩니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
