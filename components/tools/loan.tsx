"use client";

import { useEffect, useState } from "react";
import { compareLoans, dsr, equalPayment, stressedRate, type LoanInput, type LoanSummary } from "@/lib/calculators";
import { eok, manwon, num, pct } from "@/lib/format";
import { CopyShareButton, NumberField, SelectField } from "@/components/ui";

const DEFAULTS: LoanInput = {
  principal: 30000,
  annualRate: 4.5,
  years: 30,
};

const STORAGE_KEY = "recalc.loan.v1";

const DSR_LIMIT = 40; // 은행권 DSR 규제 한도(40%) — 참고선
const STRESS_PRESETS = [
  { label: "미적용", value: "0" },
  { label: "+0.75%p", value: "0.75" },
  { label: "+1.50%p", value: "1.5" },
];

function MethodCard({ s, best }: { s: LoanSummary; best: boolean }) {
  return (
    <div className={`rounded-2xl border p-4 ${best ? "border-[#c19a52] bg-[#fbf6ec]" : "border-[#e3e7f0] bg-white"}`}>
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-[14px] font-bold text-[#16213c]">{s.label}</h4>
        {best ? (
          <span className="rounded-full bg-[#0b1b3f] px-2 py-0.5 text-[10.5px] font-bold text-[#ead6ac]">이자 최소</span>
        ) : null}
      </div>
      <div className="tnum mt-2 text-[22px] font-extrabold tracking-[-0.03em] text-[#0b1b3f]">
        {manwon(s.monthlyFirst)}
        <span className="ml-1 text-[12px] font-semibold text-[#8a94ab]">/ 월 첫 달</span>
      </div>
      <dl className="mt-2 space-y-1 text-[12.5px] text-[#5b6784]">
        <div className="flex justify-between gap-2">
          <dt>총 이자</dt>
          <dd className="tnum font-semibold text-[#16213c]">{manwon(s.totalInterest)}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt>총 상환액</dt>
          <dd className="tnum font-semibold text-[#16213c]">{manwon(s.totalPayment)}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt>마지막 달</dt>
          <dd className="tnum font-semibold text-[#16213c]">{manwon(s.monthlyLast)}</dd>
        </div>
      </dl>
    </div>
  );
}

export default function LoanCalculator() {
  const [input, setInput] = useState<LoanInput>(DEFAULTS);
  const [income, setIncome] = useState(6000);
  const [stressAdd, setStressAdd] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { input?: Partial<LoanInput>; income?: number; stressAdd?: number };
        if (parsed.input) setInput({ ...DEFAULTS, ...parsed.input });
        if (typeof parsed.income === "number") setIncome(parsed.income);
        if (typeof parsed.stressAdd === "number") setStressAdd(parsed.stressAdd);
      }
    } catch {
      /* 기본값 사용 */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ input, income, stressAdd }));
    } catch {
      /* 무시 */
    }
  }, [input, income, stressAdd, loaded]);

  const summaries = compareLoans(input);
  const minInterest = Math.min(...summaries.map((s) => s.totalInterest));
  const maxInterest = Math.max(...summaries.map((s) => s.totalInterest));
  const equalFirst = summaries[0];

  const stressRate = stressedRate(input.annualRate, stressAdd);
  const stressedEqual = equalPayment(Math.max(0, input.principal), stressRate, Math.max(0.5, input.years));
  const stressDsr = dsr(stressedEqual.annualDebtService, income);

  const summary = [
    "【부동산 계산소 — 대출이자·DSR 계산】",
    `대출금 ${manwon(input.principal)} / 연 ${num(input.annualRate, 2)}% / ${num(input.years, 0)}년`,
    ...summaries.map(
      (s) =>
        `${s.label}: 월 첫 달 ${manwon(s.monthlyFirst)} · 총 이자 ${manwon(s.totalInterest)} · 총 상환 ${manwon(s.totalPayment)}`,
    ),
    `연소득 ${manwon(income)} 기준 DSR(원리금균등) ${pct(dsr(equalFirst.annualDebtService, income), 1)}` +
      (stressAdd > 0 ? ` · 스트레스 DSR(${num(stressRate, 2)}%) ${pct(stressDsr, 1)}` : ""),
    "(참고용 계산 결과입니다. 실제 한도·금리는 금융기관 심사에 따라 달라집니다)",
  ].join("\n");

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
      <div className="space-y-5">
        <NumberField
          id="loan-principal"
          label="대출금"
          value={input.principal}
          onChange={(v) => setInput((p) => ({ ...p, principal: v }))}
          suffix="만원"
          step={1000}
          presets={[
            { label: "1억", value: 10000 },
            { label: "3억", value: 30000 },
            { label: "5억", value: 50000 },
          ]}
        />

        <div className="grid grid-cols-2 gap-3.5">
          <NumberField
            id="loan-rate"
            label="연 금리"
            value={input.annualRate}
            onChange={(v) => setInput((p) => ({ ...p, annualRate: v }))}
            suffix="%"
            step={0.1}
            max={30}
            presets={[
              { label: "3.5", value: 3.5 },
              { label: "4.5", value: 4.5 },
              { label: "6.0", value: 6 },
            ]}
          />
          <NumberField
            id="loan-years"
            label="기간"
            value={input.years}
            onChange={(v) => setInput((p) => ({ ...p, years: v }))}
            suffix="년"
            step={1}
            min={1}
            max={50}
            presets={[
              { label: "10년", value: 10 },
              { label: "20년", value: 20 },
              { label: "30년", value: 30 },
              { label: "40년", value: 40 },
            ]}
          />
        </div>

        <div className="rounded-2xl border border-[#e3e7f0] bg-[#f9fafd] p-4">
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <span className="text-[13.5px] font-bold text-[#33405e]">DSR · 스트레스 DSR</span>
            <span className="text-[11.5px] text-[#8a94ab]">연소득 대비 원리금 부담</span>
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            <NumberField
              id="loan-income"
              label="연소득 (세전)"
              value={income}
              onChange={setIncome}
              suffix="만원"
              step={100}
              presets={[
                { label: "4천", value: 4000 },
                { label: "6천", value: 6000 },
                { label: "1억", value: 10000 },
              ]}
            />
            <SelectField
              id="loan-stress"
              label="스트레스 가산금리"
              value={String(stressAdd)}
              onChange={(v) => setStressAdd(Number(v))}
              options={STRESS_PRESETS}
              hint="규제지역·상품별"
            />
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-[#6b7690]">
            DSR은 연간 원리금 상환액을 연소득으로 나눈 값입니다. 은행권 총부채원리금상환비율 규제 한도는 일반적으로{" "}
            <strong className="font-semibold text-[#33405e]">40%</strong>로 운용되며, 스트레스 DSR은 여기에 가산금리를 더해
            한도를 보수적으로 계산합니다. 실제 적용 여부는 상품·지역·시점에 따라 다릅니다.
          </p>
        </div>

        <p className="rounded-xl bg-[#f4f6fa] px-3.5 py-3 text-[12.5px] leading-relaxed text-[#5b6784]">
          세 가지 상환 방식을 한 번에 비교합니다. <strong className="font-semibold text-[#33405e]">원리금균등</strong>은 매월
          같은 금액, <strong className="font-semibold text-[#33405e]">원금균등</strong>은 초반 부담이 크고 갈수록 줄며,{" "}
          <strong className="font-semibold text-[#33405e]">만기일시</strong>는 이자만 내다가 만기에 원금을 한 번에 갚습니다.
        </p>
      </div>

      <div className="space-y-4">
        <div className="result-hero">
          <div className="result-kicker">월 상환액 · 원리금균등 기준</div>
          <div className="result-big tnum mt-1">
            {manwon(equalFirst.monthlyFirst)}
            <span className="unit">/ 월</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 text-[13px] text-[#c8d3ea]">
            <div>
              총 이자 <strong className="tnum block text-[16px] text-[#e5c78f]">{eok(equalFirst.totalInterest)}</strong>
            </div>
            <div>
              총 상환액 <strong className="tnum block text-[16px] text-white">{eok(equalFirst.totalPayment)}</strong>
            </div>
          </div>
          <div className="result-grid mt-4">
            <div className="result-cell">
              <div className="k">DSR (현재 금리)</div>
              <div className={`v tnum ${dsr(equalFirst.annualDebtService, income) > DSR_LIMIT ? "red" : "green"}`}>
                {income > 0 ? pct(dsr(equalFirst.annualDebtService, income), 1) : "—"}
              </div>
            </div>
            <div className="result-cell">
              <div className="k">스트레스 DSR</div>
              <div className={`v tnum ${stressDsr > DSR_LIMIT ? "red" : "green"}`}>
                {income > 0 ? pct(stressDsr, 1) : "—"}
              </div>
            </div>
          </div>
          {income > 0 && stressDsr > DSR_LIMIT ? (
            <p className="mt-3 rounded-lg bg-[#5d1f1f]/60 px-3 py-2 text-[12px] text-[#ffc9c0]">
              스트레스 DSR이 40%를 넘습니다. 대출금·기간·소득에 따라 한도가 줄 수 있어요.
            </p>
          ) : null}
        </div>

        <div className="grid gap-2.5">
          {summaries.map((s) => (
            <MethodCard key={s.method} s={s} best={s.totalInterest === minInterest && maxInterest > minInterest} />
          ))}
        </div>

        <div className="card card-pad">
          <div className="mb-3">
            <div className="text-[12px] font-bold tracking-[0.12em] text-[#a07f3f]">이자 부담 비교</div>
            <div className="mt-0.5 text-[12.5px] text-[#6b7690]">총 이자를 100% 기준으로 비교했습니다</div>
          </div>
          <div className="space-y-3">
            {summaries.map((s) => (
              <div key={s.method}>
                <div className="mb-1 flex items-baseline justify-between text-[12.5px]">
                  <span className="font-semibold text-[#33405e]">{s.label}</span>
                  <span className="tnum font-bold text-[#16213c]">{manwon(s.totalInterest)}</span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${maxInterest > 0 ? Math.max(4, (s.totalInterest / maxInterest) * 100) : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <CopyShareButton buildText={() => summary} />
          </div>
        </div>
      </div>
    </div>
  );
}
