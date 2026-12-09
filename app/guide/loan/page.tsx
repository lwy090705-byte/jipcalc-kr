import type { Metadata } from "next";
import Link from "next/link";
import Faq, { faqJsonLd, type FaqItem } from "@/components/faq";

export const metadata: Metadata = {
  title: "대출 상환방식 비교 — 원리금균등·원금균등·만기일시와 DSR",
  description:
    "같은 대출금과 금리에서도 상환방식에 따라 총이자가 달라집니다. 세 방식의 계산 원리와 DSR·스트레스 DSR 한도를 예시로 정리했습니다.",
  alternates: { canonical: "/guide/loan" },
};

const FAQS: FaqItem[] = [
  {
    q: "원리금균등이 가장 무난한가요?",
    a: "매월 상환액이 일정해 생활비 계획을 세우기 쉽다는 장점이 있습니다. 다만 총이자는 원금균등보다 많습니다. 소득이 안정적이고 매월 같은 금액을 감당할 수 있다면 원리금균등이 무난하고, 초반 상환 여력이 있다면 원금균등이 이자 절감에 유리합니다.",
  },
  {
    q: "만기일시는 어떤 경우에 쓰나요?",
    a: "월 부담을 낮춰 현금흐름을 확보하고 싶을 때, 또는 만기에 원금을 갚을 자금 계획(다른 자산 매각, 보증금 반환 등)이 확실할 때 씁니다. 총이자가 가장 많고 만기 원금 부담이 크므로, 금리 상승과 재융자 위험을 함께 고려해야 합니다.",
  },
  {
    q: "DSR과 DTI는 무엇이 다른가요?",
    a: "DTI(총부채상환비율)는 주택담보대출의 이자와 기타대출 이자를 소득과 비교하는 지표이고, DSR은 모든 가계대출의 원금과 이자를 합쳐 소득으로 나눈 더 엄격한 지표입니다. 현재 은행권에서는 DSR을 중심으로 대출 한도를 관리합니다.",
  },
  {
    q: "스트레스 DSR은 왜 적용되나요?",
    a: "금리가 오르는 상황을 가정해 상환 능력을 보수적으로 심사하는 제도입니다. 실제 금리에 가산금리를 더해 DSR을 계산하므로, 같은 소득·대출이라도 한도가 줄어들 수 있습니다. 적용 지역과 상품, 시점에 따라 가산금리가 다르므로 금융기관에 확인하세요.",
  },
  {
    q: "중도상환수수료는 어떻게 계산되나요?",
    a: "보통 상환금액 × 수수료율 × (남은 기간 ÷ 대출 기간)으로 계산합니다. 3년 이상 유지하면 면제되는 상품이 많지만, 최근에는 면제 기간이 짧아지는 추세입니다. 중도상환을 계획하고 있다면 약정서의 수수료율과 면제 조건을 먼저 확인하세요.",
  },
];

export default function LoanGuidePage() {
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
            <span className="text-[#43506d]">대출 가이드</span>
          </nav>
          <div className="mt-4 max-w-3xl">
            <span className="badge">대출 · DSR</span>
            <h1 className="mt-4 text-[30px] leading-[1.25] font-extrabold tracking-[-0.045em] text-[#0b1b3f] sm:text-[38px]">
              같은 3억, 30년인데 총이자가 2억 차이 나는 이유
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5b6784]">
              원리금균등·원금균등·만기일시의 계산 원리와 총이자 차이, 그리고 대출 한도를 결정하는 DSR·스트레스 DSR을 예시로
              풀어봅니다.
            </p>
          </div>
        </div>
      </div>

      <article className="guide shell py-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="max-w-3xl">
            <h2>1. 세 가지 상환방식, 무엇이 다른가</h2>
            <p>
              대출 상환방식은 크게 세 가지입니다. 원금을 언제 갚느냐에 따라 매월 부담과 총이자가 달라집니다.
            </p>
            <ul>
              <li>
                <strong>원리금균등</strong>: 매월 원금과 이자를 합친 금액이 같습니다. 계산이 단순하고 생활비 계획을 세우기
                쉽지만, 초반에는 이자 비중이 높아 원금이 천천히 줄어듭니다.
              </li>
              <li>
                <strong>원금균등</strong>: 원금을 매월 똑같이 나눠 갚고, 이자는 남은 잔액에만 붙습니다. 초반 월 상환액이
                가장 크지만 총이자는 가장 적습니다.
              </li>
              <li>
                <strong>만기일시</strong>: 매월 이자만 내고 원금은 만기에 한 번에 갚습니다. 월 부담은 가장 적지만, 이자가
                원금 전체에 계속 붙어 총이자가 가장 많습니다.
              </li>
            </ul>

            <h2>2. 3억원 · 연 4.5% · 30년으로 비교하면</h2>
            <div className="my-6 overflow-hidden rounded-2xl border border-[#e3e7f0] bg-white">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>구분</th>
                    <th className="num">월 첫 달</th>
                    <th className="num">월 마지막</th>
                    <th className="num">총이자</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold">원리금균등</td>
                    <td className="num">152만원</td>
                    <td className="num">152만원</td>
                    <td className="num">2억 4,722만원</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">원금균등</td>
                    <td className="num">196만원</td>
                    <td className="num">84만원</td>
                    <td className="num">2억 306만원</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">만기일시</td>
                    <td className="num">113만원</td>
                    <td className="num">113만원</td>
                    <td className="num">4억 500만원</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              원금균등과 원리금균등의 총이자 차이는 약 4,400만원, 만기일시와 원금균등의 차이는 약 2억원입니다. 월 부담이
              가장 낮은 만기일시가 총이자는 가장 높다는 점을 기억해야 합니다. 만기일시는 원금을 거의 갚지 않기 때문에
              이자가 30년 내내 3억원 전체에 붙습니다.
            </p>
            <p>
              반대로 원금균등은 첫 달 196만원으로 부담이 크지만, 10년 뒤에는 월 130만원 수준, 20년 뒤에는 90만원 수준으로
              줄어듭니다. 초반 현금흐름이 넉넉하다면 원금균등이, 그렇지 않다면 원리금균등이 현실적입니다.
            </p>

            <h2>3. 계산 공식 (직접 확인하고 싶다면)</h2>
            <div className="my-5 rounded-2xl bg-[#f6f8fc] p-5 text-[13.5px] leading-relaxed text-[#33405e]">
              <p className="mb-2">
                <strong>원리금균등 월 상환액</strong> = P × r ÷ (1 − (1 + r)<sup>−n</sup>)
              </p>
              <p className="mb-2">
                <strong>원금균등 월 상환액</strong> = P ÷ n + 남은 원금 × r
              </p>
              <p>
                <strong>만기일시 월 이자</strong> = P × r
              </p>
              <p className="mt-2 text-[12px] text-[#6b7690]">P: 대출 원금, r: 월 이자율(연 금리 ÷ 12), n: 총 상환 개월 수</p>
            </div>

            <h2>4. DSR — 대출 한도를 결정하는 숫자</h2>
            <p>
              DSR(총부채원리금상환비율)은 <strong>모든 가계대출의 연간 원리금 상환액 ÷ 연소득 × 100</strong>입니다. 예를 들어
              연소득 6,000만원인 사람이 3억원을 연 4.5%, 30년 원리금균등으로 빌리면 연간 상환액은 약 1,824만원이고 DSR은
              약 30.4%입니다. 은행권 규제 한도가 40%라면, 다른 대출이 없다는 전제로 추가 여력이 남아 있는 셈입니다.
            </p>
            <p>
              여기에 <strong>스트레스 DSR</strong>이 적용되면 금리에 가산금리를 더해 다시 계산합니다. 같은 조건에서
              가산금리 1.5%p를 적용하면 금리는 6.0%가 되고 월 상환액은 약 180만원, DSR은 36.0%로 올라갑니다. 실제 금리는
              그대로지만, 심사에서는 금리가 올랐을 때를 가정해 한도를 줄이는 것입니다.
            </p>
            <div className="note mt-5">
              DSR 한도와 스트레스 가산금리는 지역(수도권·규제지역), 상품(주담대·신용대출·전세대출), 시점에 따라 다르게
              적용됩니다. 2026년 기준 정확한 적용 여부는 취급 금융기관에 확인하세요.
            </div>

            <h2>5. 금리 유형과 중도상환, 이것도 비교하세요</h2>
            <ul>
              <li>
                <strong>고정금리 vs 변동금리</strong>: 고정금리는 상환액이 일정해 계획을 세우기 쉽고, 변동금리는 초기 금리가
                낮은 대신 금리 상승 위험이 있습니다. 혼합형(5년 고정 후 변동)도 많이 쓰입니다.
              </li>
              <li>
                <strong>거치기간</strong>: 초기에 원금을 갚지 않고 이자만 내는 기간입니다. 현금흐름은 편해지지만 총이자는
                늘어납니다.
              </li>
              <li>
                <strong>중도상환수수료</strong>: 상환금액 × 수수료율 × (남은 기간 ÷ 전체 기간)으로 계산됩니다. 3년 이상
                유지 시 면제되는 상품이 많지만 조건이 다르므로 약정서를 확인하세요.
              </li>
              <li>
                <strong>인지세·근저당 설정비</strong>: 5천만원 초과 대출은 인지세가 발생하고, 근저당권 설정비용도 듭니다.
                소액이지만 초기 비용에 포함해 비교하는 것이 좋습니다.
              </li>
            </ul>

            <h2>6. 나에게 맞는 방식을 고르는 순서</h2>
            <ol>
              <li>매월 안정적으로 감당할 수 있는 상환액 상한을 정합니다.</li>
              <li>그 범위 안에서 원리금균등·원금균등의 총이자를 비교합니다.</li>
              <li>DSR 40% 이내인지, 스트레스 DSR에서도 여유가 있는지 확인합니다.</li>
              <li>금리 상승 시 월 상환액이 얼마까지 늘어나는지 계산합니다.</li>
              <li>중도상환 계획이 있다면 수수료와 면제 조건까지 확인합니다.</li>
            </ol>
            <p>
              계산기에서 대출금·금리·기간을 바꿔 보면 세 방식의 차이를 즉시 확인할 수 있습니다. 숫자를 비교한 뒤 금융기관
              상담에서 실제 조건을 확인하는 순서가 가장 안전합니다.
            </p>

            <div className="note mt-8">
              이 글의 수치는 계산 예시이며, 실제 대출 금리·한도·수수료는 금융기관 심사와 상품 조건에 따라 달라집니다.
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
                대출금·금리·기간을 넣으면 세 가지 상환방식의 월 상환액과 총이자, DSR을 한 번에 비교합니다.
              </p>
              <Link href="/#loan" className="btn btn-primary mt-4 w-full">
                대출이자·DSR 계산기 열기
              </Link>
              <div className="mt-5 border-t border-[#eef1f6] pt-4">
                <div className="text-[11.5px] font-bold text-[#8a94ab]">함께 보면 좋은 가이드</div>
                <ul className="mt-2 space-y-1.5 text-[12.5px]">
                  <li>
                    <Link href="/guide/rental-yield" className="text-[#8a6526] hover:underline">
                      임대수익률 계산법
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
