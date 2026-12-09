"use client";

import { useEffect, useState } from "react";
import { calcRental, type RentalInput } from "@/lib/calculators";
import { eok, manwon, num, pct, years } from "@/lib/format";
import { CopyShareButton, MetricRow, NumberField } from "@/components/ui";

const DEFAULTS: RentalInput = {
  price: 50000,
  deposit: 5000,
  monthlyRent: 200,
  loan: 25000,
  rate: 4.5,
  taxRate: 4.6,
  extraCost: 300,
  annualExpense: 120,
  vacancy: 0,
};

const TAX_PRESETS = [
  { label: "상가·오피스텔 4.6%", value: "4.6" },
  { label: "주택 6억 이하 1.1%", value: "1.1" },
  { label: "주택 6~9억 2.2%", value: "2.2" },
  { label: "주택 9억 초과 3.3%", value: "3.3" },
];

const STORAGE_KEY = "recalc.rental.v1";

export default function RentalCalculator() {
  const [input, setInput] = useState<RentalInput>(DEFAULTS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<RentalInput>;
        setInput({ ...DEFAULTS, ...parsed });
      }
    } catch {
      /* 저장된 값이 깨져 있으면 기본값 사용 */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(input));
    } catch {
      /* 저장 실패는 무시 */
    }
  }, [input, loaded]);

  const set = <K extends keyof RentalInput>(key: K) => (v: number) =>
    setInput((prev) => ({ ...prev, [key]: v }));

  const r = calcRental(input);

  const summary = [
    "【부동산 계산소 — 임대수익률 계산】",
    `매매가 ${manwon(input.price)} / 보증금 ${manwon(input.deposit)} / 월세 ${manwon(input.monthlyRent)}`,
    `대출 ${manwon(input.loan)} (연 ${num(input.rate, 2)}%)`,
    `취득세 ${manwon(r.acquisitionTax)} · 총투자 ${manwon(r.totalCost)} · 자기자본 ${manwon(r.equity)}`,
    `연 임대수입 ${manwon(r.annualRent)} · 연 이자 ${manwon(r.annualInterest)} · 연 순수익 ${manwon(r.annualNet)}`,
    `표면 수익률 ${pct(r.grossYield)} · 순수익률(총투자) ${pct(r.netYield)} · 자기자본수익률 ${pct(r.cashOnCash)}`,
    `월 현금흐름 ${manwon(r.monthlyCashFlow)} · 회수 기간 ${years(r.paybackYears)}`,
    "(참고용 계산 결과입니다. 실제 세금·대출 조건은 금융기관·세무사 확인 필요)",
  ].join("\n");

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-3.5">
          <NumberField
            id="rental-price"
            label="매매가"
            value={input.price}
            onChange={set("price")}
            suffix="만원"
            step={1000}
            presets={[
              { label: "3억", value: 30000 },
              { label: "5억", value: 50000 },
              { label: "10억", value: 100000 },
            ]}
          />
          <NumberField
            id="rental-deposit"
            label="보증금"
            value={input.deposit}
            onChange={set("deposit")}
            suffix="만원"
            step={500}
            hint="받는 보증금"
          />
          <NumberField
            id="rental-rent"
            label="월세"
            value={input.monthlyRent}
            onChange={set("monthlyRent")}
            suffix="만원"
            step={10}
            presets={[
              { label: "100", value: 100 },
              { label: "200", value: 200 },
              { label: "500", value: 500 },
            ]}
          />
          <NumberField
            id="rental-vacancy"
            label="공실률"
            value={input.vacancy}
            onChange={set("vacancy")}
            suffix="%"
            step={1}
            max={100}
            hint="연간 비는 비율"
          />
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <NumberField
            id="rental-loan"
            label="대출금"
            value={input.loan}
            onChange={set("loan")}
            suffix="만원"
            step={1000}
            hint="이자만 계산"
          />
          <NumberField id="rental-rate" label="대출 금리" value={input.rate} onChange={set("rate")} suffix="%" step={0.1} />
        </div>

        <div className="field">
          <NumberField
            id="rental-tax"
            label="취득세율"
            value={input.taxRate}
            onChange={set("taxRate")}
            suffix="%"
            step={0.1}
            max={20}
            hint="지역·주택 수에 따라 다름"
          />
          <div className="chips">
            {TAX_PRESETS.map((p) => (
              <button
                key={p.value}
                type="button"
                className="chip"
                onClick={() => set("taxRate")(Number(p.value))}
                aria-pressed={input.taxRate === Number(p.value)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <NumberField
            id="rental-extra"
            label="기타 취득비용"
            value={input.extraCost}
            onChange={set("extraCost")}
            suffix="만원"
            step={50}
            hint="등기·중개·법무"
          />
          <NumberField
            id="rental-expense"
            label="연간 관리·수선비"
            value={input.annualExpense}
            onChange={set("annualExpense")}
            suffix="만원"
            step={10}
            hint="보유 중 비용"
          />
        </div>

        <p className="rounded-xl bg-[#f4f6fa] px-3.5 py-3 text-[12.5px] leading-relaxed text-[#5b6784]">
          계산 기준: 대출은 <strong className="font-semibold text-[#33405e]">매월 이자만 내는 방식</strong>(원금 미상환)으로
          잡았습니다. 자기자본 = 매매가 + 취득세 + 기타비용 − 보증금 − 대출금이며, 공실률을 반영한 실제 임대수입으로
          수익률을 계산합니다.
        </p>
      </div>

      <div className="space-y-4">
        <div className="result-hero">
          <div className="result-kicker">자기자본수익률 (레버리지 ROE)</div>
          <div className="result-big tnum mt-1">
            {r.equityPositive ? pct(r.cashOnCash) : "—"}
            <span className="unit">/ 년</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 text-[13px] text-[#c8d3ea]">
            <div>
              월 현금흐름 <strong className={`tnum block text-[16px] ${r.monthlyCashFlow >= 0 ? "text-[#7fe0b4]" : "text-[#ff9f92]"}`}>
                {manwon(r.monthlyCashFlow)}
              </strong>
            </div>
            <div>
              연 순수익 <strong className={`tnum block text-[16px] ${r.annualNet >= 0 ? "text-[#7fe0b4]" : "text-[#ff9f92]"}`}>
                {manwon(r.annualNet)}
              </strong>
            </div>
          </div>
          <div className="result-grid mt-4">
            <div className="result-cell">
              <div className="k">실제 투입 자기자본</div>
              <div className="v gold tnum">{eok(r.equity)}</div>
            </div>
            <div className="result-cell">
              <div className="k">자기자본 회수 기간</div>
              <div className="v tnum">{r.annualNet > 0 && r.equityPositive ? years(r.paybackYears) : "회수 불가"}</div>
            </div>
            <div className="result-cell">
              <div className="k">표면 수익률</div>
              <div className="v tnum">{pct(r.grossYield)}</div>
            </div>
            <div className="result-cell">
              <div className="k">순수익률 (총투자)</div>
              <div className="v tnum">{pct(r.netYield)}</div>
            </div>
          </div>
          {!r.equityPositive ? (
            <p className="mt-3 rounded-lg bg-[#5d1f1f]/60 px-3 py-2 text-[12px] text-[#ffc9c0]">
              보증금과 대출금이 총투자금을 넘어섭니다. 보증금·대출 조건을 확인해 주세요.
            </p>
          ) : null}
        </div>

        <div className="card card-pad">
          <dl>
            <MetricRow label={`취득세 (${num(input.taxRate, 1)}%)`} value={manwon(r.acquisitionTax)} />
            <MetricRow label="총투자금 (매매가+취득비용)" value={manwon(r.totalCost)} />
            <MetricRow label="연 임대수입 (공실 반영)" value={manwon(r.annualRent)} />
            <MetricRow label="연 대출이자" value={manwon(r.annualInterest)} tone="negative" />
            <MetricRow label="LTV (매매가 대비 대출)" value={pct(r.ltv, 1)} />
          </dl>
          <div className="mt-4">
            <CopyShareButton buildText={() => summary} />
          </div>
        </div>
      </div>
    </div>
  );
}
