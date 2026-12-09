import type { Metadata } from "next";
import Link from "next/link";
import Faq, { faqJsonLd, type FaqItem } from "@/components/faq";

export const metadata: Metadata = {
  title: "임대수익률 계산법 — 표면 수익률과 순수익률의 차이",
  description:
    "상가·오피스텔·아파트 임대수익률 계산 공식과 취득세, 공실, 관리비, 레버리지를 반영하는 방법을 실제 예시로 정리했습니다.",
  alternates: { canonical: "/guide/rental-yield" },
};

const FAQS: FaqItem[] = [
  {
    q: "수익률은 매매가로 나누나요, 투자금으로 나누나요?",
    a: "표면 수익률은 관행적으로 연 임대료를 매매가로 나눕니다. 하지만 실제 수익은 취득세·중개보수까지 포함한 총투자금과, 대출·보증금을 뺀 내 자기자본을 기준으로 봐야 합니다. 이 계산기는 세 가지를 모두 보여 주되, 판단의 중심은 순수익률과 자기자본수익률에 두도록 구성했습니다.",
  },
  {
    q: "공실률은 몇 %로 잡는 게 현실적인가요?",
    a: "지역과 업종에 따라 차이가 큽니다. 상가가 안정적으로 운영 중이라면 0~5%, 공실이 잦은 지역이나 신규 상권이라면 10~20%까지 보수적으로 잡는 경우가 있습니다. 주변 공실 이력과 임차인 교체 주기를 확인해 자기만의 기준을 세우는 것이 좋습니다.",
  },
  {
    q: "취득세와 보유세는 어떻게 반영하나요?",
    a: "이 계산기는 취득세를 매매가 × 입력 세율로 계산해 투자금에 넣습니다. 재산세·종합부동산세 같은 보유세는 매년 달라지므로 연간 관리·수선비 항목에 함께 넣거나, 세무사에게 연간 예상액을 확인해 별도로 더하는 방식이 안전합니다.",
  },
  {
    q: "대출을 원금까지 갚는 조건이면 어떻게 계산하나요?",
    a: "임대수익률 계산기의 대출은 이자만 내는 조건을 가정합니다. 원리금균등으로 갚는다면 대출이자·DSR 탭에서 월 상환액을 구한 뒤, 그 금액을 연간 비용으로 환산해 직접 반영하세요. 원금 상환분은 자산으로 쌓이므로 단순 비용과 구분해 보는 것이 정확합니다.",
  },
  {
    q: "오피스텔 수익률 계산에서 특히 조심할 점은?",
    a: "오피스텔은 주거용으로 쓰면 주택 취득세율과 주택 수 산정이 적용될 수 있고, 업무용이면 4.6% 안팎의 세율이 적용됩니다. 또 관리비에 수도·전기·냉난방이 포함되는 경우가 많아 임대인이 부담하는 고정비가 상가보다 클 수 있습니다. 취득 전 임대차 구조와 관리비 부담 주체를 반드시 확인하세요.",
  },
];

export default function RentalGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }} />

      <div className="border-b border-[#e3e7f0] bg-white">
        <div className="shell py-10 sm:py-14">
          <nav className="text-[12px] text-[#8a94ab]" aria-label="이동 경로">
            <Link href="/" className="hover:text-[#0b1b3f]">
              홈
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#43506d]">임대수익률 가이드</span>
          </nav>
          <div className="mt-4 max-w-3xl">
            <span className="badge">임대수익률</span>
            <h1 className="mt-4 text-[30px] leading-[1.25] font-extrabold tracking-[-0.045em] text-[#0b1b3f] sm:text-[38px]">
              임대수익률 계산법 — 표면 수익률과 순수익률은 다릅니다
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5b6784]">
              광고에 적힌 “수익률 5%”가 내 통장에 들어오는 5%와 같지 않은 이유, 그리고 취득세·공실·대출이자까지 반영해
              실제 남는 돈을 계산하는 방법을 정리했습니다.
            </p>
          </div>
        </div>
      </div>

      <article className="guide shell py-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="max-w-3xl">
            <h2>1. 수익률은 세 가지로 나눠 봐야 합니다</h2>
            <p>
              부동산 임대수익률을 이야기할 때 가장 많이 쓰이는 숫자는 <strong>표면 수익률</strong>입니다. 연 임대료를
              매매가로 나눈 값으로, 계산이 간단해 광고나 중개 자료에 자주 등장합니다. 하지만 표면 수익률에는 대출이자도,
              공실로 비는 기간도, 관리비와 수선비도 들어 있지 않습니다. 그래서 실제 투자 판단에는 다음 세 가지를 함께
              봐야 합니다.
            </p>

            <div className="my-6 overflow-hidden rounded-2xl border border-[#e3e7f0] bg-white">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>구분</th>
                    <th>계산식</th>
                    <th>의미</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold">표면 수익률</td>
                    <td>연 임대료 ÷ 매매가 × 100</td>
                    <td>광고에서 보는 숫자. 비용 반영 없음</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">순수익률</td>
                    <td>(연 임대료 − 이자 − 관리·수선비) ÷ 총투자금 × 100</td>
                    <td>물건 자체가 버는 실제 수익</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">자기자본수익률(ROE)</td>
                    <td>연 순수익 ÷ 내가 넣은 돈(자기자본) × 100</td>
                    <td>레버리지까지 반영한 내 돈의 수익</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              자기자본은 <strong>매매가 + 취득세 + 기타 취득비용 − 보증금 − 대출금</strong>입니다. 즉 내가 실제로 꺼내야
              하는 현금입니다. 대출을 많이 끼면 자기자본이 줄어 자기자본수익률이 커지지만, 그만큼 이자 부담과 가격 하락
              위험도 커집니다.
            </p>

            <h2>2. 실제 예시로 계산해 보기</h2>
            <p>
              매매가 5억원, 보증금 5,000만원, 월세 200만원인 상가를 가정해 보겠습니다. 대출은 2억 5,000만원, 금리 연
              4.5%, 취득세율 4.6%, 기타 취득비용 300만원, 연간 관리·수선비 120만원, 공실률 0%로 잡습니다.
            </p>
            <ul>
              <li>취득세 = 5억 × 4.6% = 2,300만원</li>
              <li>총투자금 = 5억 + 2,300만 + 300만 = 5억 2,600만원</li>
              <li>자기자본 = 5억 2,600만 − 5,000만(보증금) − 2억 5,000만(대출) = 2억 2,600만원</li>
              <li>연 임대수입 = 200만 × 12 = 2,400만원</li>
              <li>연 이자 = 2억 5,000만 × 4.5% = 1,125만원</li>
              <li>연 순수익 = 2,400만 − 1,125만 − 120만 = 1,155만원</li>
              <li>표면 수익률 = 2,400만 ÷ 5억 = 4.8%</li>
              <li>순수익률 = 1,155만 ÷ 5억 2,600만 = 2.20%</li>
              <li>자기자본수익률 = 1,155만 ÷ 2억 2,600만 = 5.11%</li>
              <li>월 현금흐름 = 1,155만 ÷ 12 ≈ 96만원</li>
            </ul>
            <p>
              표면 4.8%는 나쁘지 않아 보이지만, 비용을 빼면 물건 자체의 수익률은 2.2%로 떨어집니다. 대출 덕분에 내 돈
              기준 수익률은 5.11%로 올라가지만, 월 현금흐름은 96만원 수준입니다. 여기에 공실이 3개월 생기면 연 순수익은
              약 600만원으로 줄고 자기자본수익률은 2.6%까지 내려갑니다. <strong>수익률은 항상 비용과 공실을 넣은 뒤에
              판단해야 합니다.</strong>
            </p>

            <h2>3. 취득세 — 첫해 수익률을 좌우하는 큰 비용</h2>
            <p>
              취득세는 매매가에 비례해 한 번에 나가는 큰 비용이라, 첫해 수익률을 크게 흔듭니다. 2026년 현재 일반적인
              세율은 아래와 같지만, 보유 주택 수·지역·용도·법인 여부에 따라 달라지므로 계약 전 관할 세무서나 세무사에게
              정확한 세액을 확인해야 합니다.
            </p>
            <div className="my-6 overflow-hidden rounded-2xl border border-[#e3e7f0] bg-white">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>대상</th>
                    <th className="num">취득세율(참고)</th>
                    <th>비고</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>주택 6억원 이하</td>
                    <td className="num">1.1%</td>
                    <td>지방교육세 포함, 1주택 기준</td>
                  </tr>
                  <tr>
                    <td>주택 6억~9억원</td>
                    <td className="num">2.2%</td>
                    <td>구간 요율 적용</td>
                  </tr>
                  <tr>
                    <td>주택 9억원 초과</td>
                    <td className="num">3.3%</td>
                    <td>고가 주택</td>
                  </tr>
                  <tr>
                    <td>상가·업무용 오피스텔</td>
                    <td className="num">4.6%</td>
                    <td>취득세 4% + 부가세목</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              다주택자·조정대상지역·법인 취득은 이보다 높은 세율이 적용될 수 있고, 오피스텔은 주거용 사용 시 주택으로
              취급될 수 있습니다. 또한 등기비용, 중개보수, 법무사 비용, 인테리어·시설 교체비도 자기자본에 포함해 계산해야
              실제 수익률이 나옵니다.
            </p>

            <h2>4. 공실과 관리비 — 숫자를 가장 많이 깎는 변수</h2>
            <p>
              임대수익률 계산에서 사람들이 가장 자주 빼먹는 것이 공실과 관리비입니다. 월세 200만원짜리 상가라도 임차인이
              나가고 새 임차인을 구하는 3개월 동안은 수입이 0원입니다. 연간으로 환산하면 600만원이 사라지는 셈입니다.
            </p>
            <ul>
              <li>
                <strong>공실률</strong>: 안정적인 상권은 0~5%, 신규 상권이나 공실 이력이 있는 물건은 10~20%까지 보수적으로
                잡습니다.
              </li>
              <li>
                <strong>관리·수선비</strong>: 건물 관리비, 수도·전기 공용부, 엘리베이터·냉난방 유지비, 수선충당금을 포함합니다.
                상가는 옥상·외벽·간판 등 큰 수선이 주기적으로 발생합니다.
              </li>
              <li>
                <strong>임대료 인상률</strong>: 상가건물임대차보호법의 계약갱신요구권과 인상률 상한(5%)을 고려해야 합니다.
                임대료를 매년 올릴 수 있다고 가정한 계산은 위험합니다.
              </li>
            </ul>

            <h2>5. 레버리지는 수익률을 키우지만, 위험도 키웁니다</h2>
            <p>
              대출을 끼면 자기자본이 줄어 자기자본수익률이 올라갑니다. 위 예시에서 대출이 없었다면 자기자본은 4억
              7,600만원이 되고 자기자본수익률은 약 2.43%로 떨어집니다. 대출 2억 5,000만원이 수익률을 두 배 이상 끌어올린
              것입니다.
            </p>
            <p>
              하지만 금리가 오르면 이야기가 달라집니다. 금리가 4.5%에서 6.5%로 오르면 연 이자는 1,125만원에서 1,625만원으로
              늘고, 연 순수익은 655만원으로 줄어 자기자본수익률이 2.9%까지 내려갑니다. 임대료가 오르지 않는 상황에서
              이자만 오르면 <strong>레버리지가 손실을 증폭시키는 역레버리지</strong>가 됩니다. 대출 비중(LTV)과 금리 변동
              시나리오를 반드시 함께 계산하세요.
            </p>

            <h2>6. 상가·오피스텔·아파트, 무엇을 다르게 봐야 하나</h2>
            <div className="my-6 overflow-hidden rounded-2xl border border-[#e3e7f0] bg-white">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>구분</th>
                    <th>수익 구조</th>
                    <th>주요 위험</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold">상가</td>
                    <td>월세 중심, 권리금·임대료 상승 여지</td>
                    <td>공실 장기화, 상권 쇠퇴, 큰 수선비</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">오피스텔</td>
                    <td>월세·전세 혼합, 관리비 부담 주체 확인 필요</td>
                    <td>공급 과잉, 주택 수 산정, 취득세 이슈</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">아파트</td>
                    <td>전세·월세, 시세 차익 기대</td>
                    <td>수익률 낮음, 규제·세금, 전세보증금 반환 위험</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              아파트는 임대수익률만 보면 상가보다 낮은 경우가 많지만, 시세 차익과 환금성을 함께 봐야 합니다. 반대로 상가는
              수익률이 높아 보여도 공실과 상권 리스크가 크고, 매도 시 시간이 오래 걸릴 수 있습니다. 어떤 물건이든
              <strong>수익률·현금흐름·환금성·세금</strong> 네 가지를 함께 비교하는 것이 현실적입니다.
            </p>

            <div className="note mt-8">
              이 글의 세율과 수치는 이해를 돕기 위한 예시이며 법적 조언이 아닙니다. 실제 취득·보유·양도 세금과 대출 조건은
              개인 상황에 따라 달라지므로, 계약 전 세무사와 금융기관의 확인을 받으세요.
            </div>

            <h2 className="mt-10">자주 묻는 질문</h2>
            <div className="mt-2">
              <Faq items={FAQS} />
            </div>
          </div>

          <aside className="lg:pt-2">
            <div className="card card-pad sticky top-24">
              <div className="text-[12px] font-bold tracking-[0.12em] text-[#a07f3f]">바로 계산하기</div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#5b6784]">
                매매가·보증금·월세·대출 조건을 넣으면 취득세와 공실까지 반영한 수익률을 바로 확인할 수 있습니다.
              </p>
              <Link href="/#rental" className="btn btn-primary mt-4 w-full">
                임대수익률 계산기 열기
              </Link>
              <div className="mt-5 border-t border-[#eef1f6] pt-4">
                <div className="text-[11.5px] font-bold text-[#8a94ab]">함께 보면 좋은 가이드</div>
                <ul className="mt-2 space-y-1.5 text-[12.5px]">
                  <li>
                    <Link href="/guide/loan" className="text-[#8a6526] hover:underline">
                      대출 상환방식 3가지 비교
                    </Link>
                  </li>
                  <li>
                    <Link href="/guide/cheongyak" className="text-[#8a6526] hover:underline">
                      청약 가점 84점 배점표
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
