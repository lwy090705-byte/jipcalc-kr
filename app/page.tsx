import Link from "next/link";
import CalculatorTabs from "@/components/tools/tabs";
import Faq, { faqJsonLd, type FaqItem } from "@/components/faq";

const HOME_FAQS: FaqItem[] = [
  {
    q: "표면 수익률과 순수익률은 무엇이 다른가요?",
    a: "표면 수익률은 연 임대수입을 총투자금으로 나눈 값으로, 대출이자와 관리비를 빼기 전 숫자입니다. 순수익률은 대출이자·관리비·공실 손실까지 모두 뺀 실제 남는 돈을 기준으로 합니다. 광고에 적힌 수익률은 대부분 표면 수익률이므로, 투자 판단은 순수익률과 자기자본수익률(ROE)로 하는 것이 안전합니다.",
  },
  {
    q: "취득세율은 몇 %로 넣어야 하나요?",
    a: "상가와 오피스텔(업무시설)은 일반적으로 4.6% 안팎, 주택은 6억원 이하 1.1%, 6억~9억원 2.2%, 9억원 초과 3.3% 수준입니다. 다만 보유 주택 수, 조정대상지역 여부, 오피스텔의 주거용 사용 여부, 법인 여부에 따라 세율이 크게 달라지므로 계약 전 관할 세무서나 세무사에게 정확한 세액을 확인하세요. 이 계산기는 직접 입력한 세율로 취득세를 추정합니다.",
  },
  {
    q: "대출 원금 상환도 계산에 들어가나요?",
    a: "임대수익률 계산기의 대출은 이자만 내는 방식(원금 미상환)을 가정합니다. 실제로는 원금을 조금씩 갚으면 현금흐름이 줄고 자기자본이 늘어나므로, 대출 조건이 원리금균등이라면 대출이자·DSR 탭에서 월 상환액을 먼저 확인한 뒤 그 금액을 비용에 반영해 보세요.",
  },
  {
    q: "원리금균등, 원금균등, 만기일시 중 무엇이 유리한가요?",
    a: "총 이자는 원금균등이 가장 적고, 원리금균등이 중간, 만기일시가 가장 많습니다. 원금을 만기까지 갚지 않는 만기일시는 이자가 원금 전체에 계속 붙기 때문입니다. 대신 만기일시는 월 부담이 가장 적고, 원금균등은 초반 월 상환액이 큽니다. 매월 감당 가능한 현금흐름과 만기 자금 계획을 함께 보고 고르는 것이 맞습니다. 세 가지를 한 화면에서 비교해 보세요.",
  },
  {
    q: "DSR 40%는 무슨 뜻인가요?",
    a: "DSR(총부채원리금상환비율)은 모든 대출의 연간 원리금 상환액을 연소득으로 나눈 비율입니다. 40%라면 연소득의 40%까지 원리금 상환에 쓰는 구조라는 뜻이며, 은행권 규제 한도로 널리 운용됩니다. 스트레스 DSR은 여기에 가산금리를 더해 금리가 오르는 상황까지 가정한 보수적 계산입니다.",
  },
  {
    q: "청약 가점 84점은 어떻게 구성되나요?",
    a: "민영주택 일반공급 가점제는 무주택 기간 32점, 부양가족 수 35점, 청약통장 가입기간 17점으로 총 84점입니다. 무주택 기간은 만 30세가 된 날부터, 통장 가입기간은 15년 이상이면 만점입니다. 특별공급(신혼부부·생애최초·다자녀 등)은 가점이 아닌 별도 자격과 순위로 선정됩니다.",
  },
  {
    q: "입력한 정보가 서버에 저장되나요?",
    a: "아니요. 모든 계산은 브라우저 안에서만 이루어지고 입력값을 서버로 전송하지 않습니다. 편의를 위해 마지막 입력값을 사용 중인 기기의 브라우저 저장소(localStorage)에만 보관하며, 브라우저 기록을 지우면 함께 삭제됩니다. 자세한 내용은 개인정보처리방침을 참고하세요.",
  },
  {
    q: "계산 결과를 그대로 믿어도 되나요?",
    a: "계산 결과는 입력값을 바탕으로 한 참고 자료입니다. 실제 취득세·보유세, 대출 한도와 금리, 청약 자격은 개인 상황과 제도 변경에 따라 달라집니다. 계약이나 청약 전에는 세무사, 금융기관, 청약홈의 공식 안내를 반드시 확인하세요.",
  },
];

const GUIDE_CARDS = [
  {
    href: "/guide/rental-yield",
    tag: "임대수익률",
    title: "수익률 숫자에 속지 않는 법",
    desc: "표면 수익률과 순수익률의 차이, 취득세·공실·수선비를 반영하는 공식, 상가와 오피스텔의 함정까지 정리했습니다.",
    points: ["취득세·공실 반영 공식", "레버리지 ROE 읽는 법", "임차인·권리금 체크리스트"],
  },
  {
    href: "/guide/loan",
    tag: "대출·DSR",
    title: "상환방식 3가지, 총액은 얼마나 달라질까",
    desc: "원리금균등·원금균등·만기일시의 총이자 차이와 DSR·스트레스 DSR 계산 구조를 예시와 함께 설명합니다.",
    points: ["총이자 비교 예시", "DSR 한도 계산법", "중도상환·금리 변동 대비"],
  },
  {
    href: "/guide/cheongyak",
    tag: "청약 가점",
    title: "84점 만점, 어디서 점수가 갈릴까",
    desc: "무주택 기간·부양가족·통장 가입기간 배점표와 헷갈리는 기산일, 특별공급과의 차이를 정리했습니다.",
    points: ["항목별 배점표", "기산일·부양가족 기준", "가점을 지키는 관리법"],
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(HOME_FAQS)) }}
      />

      {/* ── hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-[#e3e7f0] bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(60% 60% at 85% 0%, rgba(193,154,82,0.13), transparent 60%), radial-gradient(50% 50% at 10% 10%, rgba(20,38,79,0.06), transparent 60%)",
          }}
        />
        <div className="shell relative py-14 sm:py-20">
          <div className="max-w-3xl">
            <span className="badge">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#c19a52]" aria-hidden />
              2026년 기준 세율·청약 기준 반영 · 무료
            </span>
            <h1 className="mt-5 text-[32px] leading-[1.22] font-extrabold tracking-[-0.045em] text-[#0b1b3f] sm:text-[46px] sm:leading-[1.16]">
              부동산 수익률부터 청약 가점까지,
              <br className="hidden sm:block" /> <span className="text-[#9a7a3c]">숫자로 먼저</span> 확인하세요
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5b6784] sm:text-[16.5px]">
              상가·오피스텔·아파트 임대수익률, 대출이자와 DSR, 청약 가점을 한 화면에서 계산합니다. 취득세·공실·레버리지까지
              반영한 실제 숫자로 계약 전에 판단하세요.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="#calculator" className="btn btn-primary px-6 py-3 text-[14.5px]">
                계산기 바로 쓰기
              </Link>
              <Link href="/guide/cheongyak" className="btn btn-ghost px-5 py-3 text-[14px]">
                청약 배점표 보기
              </Link>
            </div>
            <dl className="mt-9 grid max-w-xl grid-cols-3 gap-3 border-t border-[#eef1f6] pt-6">
              {[
                { k: "3개 계산기", v: "수익률·대출·청약" },
                { k: "84점 만점", v: "청약 가점 자동" },
                { k: "0원", v: "회원가입 없음" },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="text-[11.5px] font-semibold text-[#8a94ab]">{s.v}</dt>
                  <dd className="mt-0.5 text-[16px] font-extrabold tracking-[-0.03em] text-[#0b1b3f]">{s.k}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── calculator ───────────────────────────────────── */}
      <section className="shell -mt-2 py-10 sm:py-12">
        <CalculatorTabs />
      </section>

      {/* ── what it answers ──────────────────────────────── */}
      <section className="shell py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              n: "01",
              t: "이 물건, 남는 장사일까?",
              d: "5억 상가에 월세 200만원. 대출이자와 취득세를 빼면 실제로 얼마가 남는지 계산합니다.",
            },
            {
              n: "02",
              t: "대출, 어떤 방식이 유리할까?",
              d: "같은 3억·30년이라도 상환방식에 따라 총이자가 수천만원 달라집니다. 세 방식을 나란히 비교하세요.",
            },
            {
              n: "03",
              t: "내 가점으로 가능할까?",
              d: "무주택 기간·부양가족·통장 가입기간을 넣으면 84점 만점 가점이 바로 나옵니다.",
            },
          ].map((c) => (
            <div key={c.n} className="card p-5">
              <div className="text-[11px] font-bold tracking-[0.16em] text-[#c19a52]">{c.n}</div>
              <h3 className="mt-2 text-[16px] font-bold tracking-[-0.02em] text-[#0b1b3f]">{c.t}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5b6784]">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── formula ──────────────────────────────────────── */}
      <section className="shell py-10">
        <div className="card overflow-hidden">
          <div className="grid md:grid-cols-[1.05fr_1fr]">
            <div className="p-7 sm:p-9">
              <div className="text-[12px] font-bold tracking-[0.14em] text-[#a07f3f]">계산 원리</div>
              <h2 className="mt-2 text-[24px] font-extrabold tracking-[-0.035em] text-[#0b1b3f]">
                광고의 수익률과 내 통장의 수익률은 다릅니다
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#4a5674]">
                중개 광고에 적힌 수익률은 대개 대출이자·공실·수선비를 빼지 않은 표면 수익률입니다. 실제 투자 판단에 필요한
                것은 비용을 모두 반영한 순수익률과, 내가 넣은 돈 대비 수익률(자기자본수익률)입니다.
              </p>
              <div className="mt-5 space-y-2.5 rounded-xl bg-[#f6f8fc] p-4 font-[family-name:var(--font-sans)] text-[13px] text-[#33405e]">
                <p>
                  <strong className="font-bold">순수익률</strong> = (연 임대수입 − 연 대출이자 − 연 관리·수선비) ÷ 총투자금 ×
                  100
                </p>
                <p>
                  <strong className="font-bold">자기자본수익률</strong> = 연 순수익 ÷ (매매가 + 취득비용 − 보증금 − 대출금) ×
                  100
                </p>
                <p>
                  <strong className="font-bold">회수 기간</strong> = 자기자본 ÷ 연 순수익
                </p>
              </div>
            </div>
            <div className="relative flex flex-col justify-center gap-4 bg-[#0b1b3f] p-7 text-white sm:p-9">
              <div className="text-[11.5px] font-semibold tracking-[0.1em] text-[#c9b184]">예시 · 5억 상가</div>
              <div className="space-y-2.5 text-[13.5px] text-[#d8e0f0]">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <span>매매가 / 보증금 / 월세</span>
                  <span className="tnum font-semibold text-white">5억 · 5천 · 200만</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <span>대출 2.5억 · 연 4.5%</span>
                  <span className="tnum font-semibold text-white">연 이자 1,125만</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <span>취득세 4.6% + 기타비용</span>
                  <span className="tnum font-semibold text-white">2,600만</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <span>자기자본</span>
                  <span className="tnum font-semibold text-[#e5c78f]">2억 2,600만</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>자기자본수익률 (연 순수익 1,155만)</span>
                  <span className="tnum text-[15px] font-bold text-[#7fe0b4]">5.11%</span>
                </div>
              </div>
              <p className="text-[11.5px] leading-relaxed text-[#94a6c7]">
                * 위 숫자는 계산 예시입니다. 실제 세율·금리는 개인 조건에 따라 달라집니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── guides ───────────────────────────────────────── */}
      <section className="shell py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[12px] font-bold tracking-[0.14em] text-[#a07f3f]">깊이 있는 가이드</div>
            <h2 className="mt-2 text-[25px] font-extrabold tracking-[-0.04em] text-[#0b1b3f]">
              계산기보다 중요한 것은 기준입니다
            </h2>
          </div>
          <p className="max-w-md text-[13.5px] leading-relaxed text-[#6b7690]">
            숫자를 넣기 전에 알아야 할 세법·금융·청약 기준을 실무 관점으로 정리했습니다.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {GUIDE_CARDS.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="card group flex flex-col p-6 transition-colors hover:border-[#d9c194]"
            >
              <span className="text-[11px] font-bold tracking-[0.12em] text-[#a07f3f]">{g.tag}</span>
              <h3 className="mt-2 text-[17.5px] font-extrabold tracking-[-0.03em] text-[#0b1b3f]">{g.title}</h3>
              <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-[#5b6784]">{g.desc}</p>
              <ul className="mt-4 space-y-1.5 border-t border-[#eef1f6] pt-4">
                {g.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-[12.5px] text-[#43506d]">
                    <span className="mt-[7px] inline-block h-1 w-1 flex-none rounded-full bg-[#c19a52]" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              <span className="mt-4 text-[12.5px] font-bold text-[#8a6526] group-hover:underline">가이드 읽기 →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── checklist ────────────────────────────────────── */}
      <section className="shell py-10">
        <div className="card card-pad sm:p-9">
          <div className="mb-6">
            <div className="text-[12px] font-bold tracking-[0.14em] text-[#a07f3f]">실전 체크리스트</div>
            <h2 className="mt-2 text-[25px] font-extrabold tracking-[-0.04em] text-[#0b1b3f]">계약 전에 이 3가지는 꼭</h2>
          </div>
          <div className="grid gap-7 md:grid-cols-3">
            {[
              {
                t: "투자 전",
                items: [
                  "실제 임대료(보증금·권리금 포함) 확인",
                  "공실 이력과 주변 공급 물량",
                  "취득세·보유세·수선비 반영",
                  "대출 금리 변동 시 현금흐름",
                  "매도 시 예상 차익과 세금",
                ],
              },
              {
                t: "대출 전",
                items: [
                  "총이자와 월 상환액 비교",
                  "DSR 40% 이내인지 확인",
                  "중도상환수수료율",
                  "변동·고정금리 조건",
                  "스트레스 DSR 적용 여부",
                ],
              },
              {
                t: "청약 전",
                items: [
                  "무주택 기간 기산일 확인",
                  "부양가족 등록 요건(3년)",
                  "통장 가입기간·납입 횟수",
                  "특별공급 자격 동시 검토",
                  "공고문의 가점제 비율 확인",
                ],
              },
            ].map((col) => (
              <div key={col.t}>
                <h3 className="flex items-center gap-2 text-[14.5px] font-bold text-[#14264f]">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#f6eddc] text-[11px] font-bold text-[#8a6526]">
                    ✓
                  </span>
                  {col.t}
                </h3>
                <ul className="mt-3 space-y-2">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-[#4a5674]">
                      <span className="mt-[8px] inline-block h-1 w-1 flex-none rounded-full bg-[#c9b184]" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── faq ──────────────────────────────────────────── */}
      <section className="shell py-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 text-center">
            <div className="text-[12px] font-bold tracking-[0.14em] text-[#a07f3f]">자주 묻는 질문</div>
            <h2 className="mt-2 text-[25px] font-extrabold tracking-[-0.04em] text-[#0b1b3f]">
              계산하다 막히는 부분
            </h2>
          </div>
          <div className="card px-6 py-2 sm:px-8">
            <Faq items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* ── cta ──────────────────────────────────────────── */}
      <section className="shell pb-6 pt-4">
        <div className="relative overflow-hidden rounded-3xl bg-[#0b1b3f] px-7 py-10 text-center sm:px-10 sm:py-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(50% 80% at 50% 0%, rgba(193,154,82,0.25), transparent 70%), radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "auto, 20px 20px",
            }}
          />
          <div className="relative">
            <h2 className="text-[24px] font-extrabold tracking-[-0.04em] text-white sm:text-[28px]">
              숫자 3분이면, 판단은 훨씬 단단해집니다
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-[13.5px] leading-relaxed text-[#c8d3ea]">
              회원가입 없이 무료로 계산하고, 결과 요약을 복사해 가족·중개사와 바로 공유하세요.
            </p>
            <Link href="#calculator" className="btn btn-gold mt-6 px-6 py-3">
              지금 계산해 보기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
