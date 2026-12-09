import type { Metadata } from "next";
import Link from "next/link";
import Faq, { faqJsonLd, type FaqItem } from "@/components/faq";

export const metadata: Metadata = {
  title: "청약 가점 계산법 — 84점 배점표와 기산일 총정리",
  description:
    "무주택 기간 32점, 부양가족 35점, 청약통장 가입기간 17점. 청약 가점 84점 만점의 배점표와 헷갈리는 기산일, 부양가족 인정 기준을 정리했습니다.",
  alternates: { canonical: "/guide/cheongyak" },
};

const FAQS: FaqItem[] = [
  {
    q: "무주택 기간은 언제부터 계산하나요?",
    a: "원칙적으로 만 30세가 된 날부터 계산합니다. 30세 이전에 혼인했다면 혼인신고일부터, 주택을 소유하다가 처분했다면 처분일부터 계산합니다. 부모와 같은 주소지에 있던 기간이라도 본인이 주택을 소유한 적이 있으면 그 기간은 제외됩니다.",
  },
  {
    q: "부양가족으로 인정되는 범위는?",
    a: "배우자, 만 60세 이상의 직계존속, 만 30세 미만의 직계비속 등이 대상이며, 신청자와 3년 이상 같은 주소지에 등록되어 있어야 인정됩니다. 세대분리 상태이거나 등록 기간이 3년 미만이면 점수에 포함되지 않을 수 있으므로 주민등록등본으로 확인하세요.",
  },
  {
    q: "통장 가입기간이 오래되면 유리한가요?",
    a: "네. 15년 이상이면 17점 만점입니다. 다만 가입기간과 별개로 지역별 1순위 조건(납입 횟수·금액)을 충족해야 청약이 가능하고, 예전 통장은 납입 인정 금액이 달라질 수 있습니다. 청약홈에서 내 통장의 인정 기간과 납입 내역을 확인할 수 있습니다.",
  },
  {
    q: "가점이 낮으면 청약이 불가능한가요?",
    a: "그렇지 않습니다. 민영주택 일반공급 중 가점제가 아닌 추첨제 물량이 있고, 신혼부부·생애최초·다자녀 등 특별공급은 가점이 아닌 별도 자격으로 선정합니다. 가점이 낮다면 특별공급 자격과 추첨제 비율이 높은 단지를 함께 노리는 전략이 현실적입니다.",
  },
  {
    q: "가점은 언제든지 올릴 수 있나요?",
    a: "무주택 기간과 통장 가입기간은 시간이 지나야 늘어나므로 본인이 통제할 수 있는 부분이 제한적입니다. 대신 부양가족 등록 요건을 미리 갖추고, 주택 소유·처분 이력으로 기산일이 밀리지 않도록 관리하는 것이 중요합니다. 청약 전에는 청약홈의 가점 계산기로 공식 점수를 확인하세요.",
  },
];

export default function CheongyakGuidePage() {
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
            <span className="text-[#43506d]">청약 가이드</span>
          </nav>
          <div className="mt-4 max-w-3xl">
            <span className="badge">청약 가점</span>
            <h1 className="mt-4 text-[30px] leading-[1.25] font-extrabold tracking-[-0.045em] text-[#0b1b3f] sm:text-[38px]">
              84점 만점 청약 가점, 어디서 점수가 갈릴까
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5b6784]">
              무주택 기간·부양가족 수·청약통장 가입기간의 배점표와, 실제로 점수를 놓치는 기산일·등록 요건을 정리했습니다.
            </p>
          </div>
        </div>
      </div>

      <article className="guide shell py-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="max-w-3xl">
            <h2>1. 84점은 세 항목으로 이루어집니다</h2>
            <p>
              민영주택 일반공급 가점제는 <strong>무주택 기간 32점, 부양가족 수 35점, 청약통장 가입기간 17점</strong>으로
              총 84점입니다. 세 항목 모두 오래되고 많을수록 높은 점수를 주는 구조라, 단기간에 끌어올리기 어렵습니다. 그래서
              내 점수가 어디서 결정되는지 미리 알고 관리하는 것이 중요합니다.
            </p>

            <h2>2. 항목별 배점표</h2>
            <h3>무주택 기간 (32점)</h3>
            <div className="my-4 overflow-hidden rounded-2xl border border-[#e3e7f0] bg-white">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>무주택 기간</th>
                    <th className="num">점수</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1년 미만</td>
                    <td className="num">2점</td>
                  </tr>
                  <tr>
                    <td>1년 이상 ~ 2년 미만</td>
                    <td className="num">4점</td>
                  </tr>
                  <tr>
                    <td>2년 이상 ~ 3년 미만</td>
                    <td className="num">6점</td>
                  </tr>
                  <tr>
                    <td>… (1년마다 2점 추가)</td>
                    <td className="num">+2점</td>
                  </tr>
                  <tr>
                    <td>15년 이상</td>
                    <td className="num">32점 (만점)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>부양가족 수 (35점)</h3>
            <div className="my-4 overflow-hidden rounded-2xl border border-[#e3e7f0] bg-white">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>부양가족 수(본인 제외)</th>
                    <th className="num">점수</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>0명</td>
                    <td className="num">5점</td>
                  </tr>
                  <tr>
                    <td>1명</td>
                    <td className="num">10점</td>
                  </tr>
                  <tr>
                    <td>2명</td>
                    <td className="num">15점</td>
                  </tr>
                  <tr>
                    <td>3명</td>
                    <td className="num">20점</td>
                  </tr>
                  <tr>
                    <td>4명 이상 (1명당 5점)</td>
                    <td className="num">최대 35점</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>청약통장 가입기간 (17점)</h3>
            <div className="my-4 overflow-hidden rounded-2xl border border-[#e3e7f0] bg-white">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>가입기간</th>
                    <th className="num">점수</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>6개월 미만</td>
                    <td className="num">1점</td>
                  </tr>
                  <tr>
                    <td>6개월 이상 ~ 1년 미만</td>
                    <td className="num">2점</td>
                  </tr>
                  <tr>
                    <td>1년 이상 (1년마다 1점 추가)</td>
                    <td className="num">3점부터</td>
                  </tr>
                  <tr>
                    <td>15년 이상</td>
                    <td className="num">17점 (만점)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>3. 예시로 계산해 보기</h2>
            <p>
              무주택 10년, 부양가족 3명, 청약통장 10년인 경우를 계산해 보겠습니다.
            </p>
            <ul>
              <li>무주택 기간: 2점 + (10년 × 2점) = 22점</li>
              <li>부양가족: 5점 + (3명 × 5점) = 20점</li>
              <li>통장 가입기간: 2점 + 10년 = 12점</li>
              <li>
                <strong>총점 = 22 + 20 + 12 = 54점</strong>
              </li>
            </ul>
            <p>
              같은 조건에서 부양가족이 1명 늘면 5점, 무주택 기간이 5년 길면 10점이 올라갑니다. 반대로 부양가족 등록이
              요건을 충족하지 못해 1명이 빠지면 5점이 사라집니다. 점수 차이가 크지 않은 것처럼 보여도, 인기 단지에서는
              1~2점으로 당락이 갈리기 때문에 미리 정확히 확인해야 합니다.
            </p>

            <h2>4. 점수를 놓치는 가장 흔한 이유 — 기산일</h2>
            <ul>
              <li>
                <strong>만 30세 이전 기간</strong>: 무주택 기간은 만 30세가 된 날부터 계산합니다. 20대에 독립해 혼자 살았던
                기간은 점수에 들어가지 않습니다.
              </li>
              <li>
                <strong>혼인신고일</strong>: 30세 이전에 혼인했다면 혼인신고일부터 무주택 기간을 계산합니다.
              </li>
              <li>
                <strong>주택 처분</strong>: 주택을 소유한 적이 있다면 처분일부터 다시 기산됩니다. 상속·증여로 지분을 가진
                경우도 이력이 남을 수 있습니다.
              </li>
              <li>
                <strong>세대분리</strong>: 부모 집에서 나와 별도 세대를 구성하면 부양가족 인정이 달라질 수 있습니다.
              </li>
            </ul>

            <h2>5. 부양가족 인정, 이렇게 확인하세요</h2>
            <p>
              부양가족은 배우자, 만 60세 이상 직계존속, 만 30세 미만 직계비속 등이 대상입니다. 핵심은{" "}
              <strong>신청자와 3년 이상 같은 주소지에 등록되어 있어야 한다</strong>는 점입니다. 주민등록상 등록 기간이
              3년을 채우지 못하면 점수에 포함되지 않으므로, 청약을 준비한다면 가족 등록을 미리 정리해 두는 것이 좋습니다.
              이혼·별거·세대분리 등 상황이 복잡하다면 청약홈 상담이나 공고문을 통해 확인하세요.
            </p>

            <h2>6. 청약통장, 가입기간만 보면 안 됩니다</h2>
            <p>
              가입기간 15년이면 17점 만점이지만, 청약 신청 자체에는 <strong>지역별 1순위 조건</strong>이 붙습니다. 수도권
              기준으로 가입 1년 이상, 매월 약정 납입금을 24회 이상 납입하는 등의 요건이 필요하고, 지역·단지에 따라 기준이
              다릅니다. 또 예전 통장은 납입 인정 금액이 달라 현재 기준으로 환산해야 할 수 있습니다.
            </p>
            <p>
              청약홈에서 내 통장의 가입일, 납입 횟수, 인정 금액을 확인하고, 공고문의 1순위 조건과 비교해 보세요. 통장을
              해지하면 그동안 쌓은 기간이 사라지므로, 당장 청약 계획이 없더라도 해지는 신중해야 합니다.
            </p>

            <h2>7. 특별공급과 일반공급, 전략을 나눠야 합니다</h2>
            <p>
              가점제는 일반공급 물량 중 일부에 적용됩니다. 신혼부부·생애최초·다자녀·노부모부양·기관추천 등 특별공급은
              가점이 아니라 별도 자격과 순위로 선정되므로, 내 상황에 맞는 특별공급이 있다면 가점이 낮아도 기회가 있습니다.
            </p>
            <p>
              반대로 가점이 높다면 가점제 비율이 높은 단지·지역을 노리는 것이 유리합니다. 같은 단지라도 공급 유형에 따라
              경쟁률과 커트라인이 크게 다르므로, 청약 전에는 공고문에서 가점제 비율과 특별공급 물량을 확인하세요.
            </p>

            <div className="note mt-8">
              청약 제도와 가점 기준은 정부 정책에 따라 변경될 수 있습니다. 실제 신청 전에는 청약홈(한국부동산원)의 공식
              가점 계산기와 해당 단지 공고문을 기준으로 확인하세요.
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
                무주택이 시작된 시점과 청약통장 가입일만 넣으면 항목별 점수와 총점을 자동으로 계산합니다.
              </p>
              <Link href="/#cheongyak" className="btn btn-primary mt-4 w-full">
                청약 가점 계산기 열기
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
                    <Link href="/guide/loan" className="text-[#8a6526] hover:underline">
                      대출 상환방식 비교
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
