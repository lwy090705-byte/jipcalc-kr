"use client";

import { useEffect, useState } from "react";
import RentalCalculator from "@/components/tools/rental";
import LoanCalculator from "@/components/tools/loan";
import CheongyakCalculator from "@/components/tools/cheongyak";

type TabKey = "rental" | "loan" | "cheongyak";

const TABS: { key: TabKey; label: string; sub: string }[] = [
  { key: "rental", label: "임대수익률", sub: "수익률·현금흐름" },
  { key: "loan", label: "대출이자·DSR", sub: "3가지 상환방식" },
  { key: "cheongyak", label: "청약 가점", sub: "84점 만점" },
];

const VALID = new Set<string>(TABS.map((t) => t.key));

export default function CalculatorTabs() {
  const [tab, setTab] = useState<TabKey>("rental");

  useEffect(() => {
    const applyHash = () => {
      const fromHash = window.location.hash.replace("#", "");
      if (VALID.has(fromHash)) setTab(fromHash as TabKey);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const select = (key: TabKey) => {
    setTab(key);
    try {
      window.history.replaceState(null, "", `#${key}`);
    } catch {
      /* 무시 */
    }
  };

  return (
    <div id="calculator" className="card card-pad scroll-mt-24">
      <div className="tabs" role="tablist" aria-label="부동산 계산기 종류">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`panel-${t.key}`}
            className="tab"
            onClick={() => select(t.key)}
          >
            {t.label}
            <small>{t.sub}</small>
          </button>
        ))}
      </div>

      <div className="mt-6">
        <section
          id="panel-rental"
          role="tabpanel"
          aria-labelledby="tab-rental"
          hidden={tab !== "rental"}
          className={tab === "rental" ? "fade-up" : undefined}
        >
          <div className="mb-5">
            <h3 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#0b1b3f]">임대수익률 계산기</h3>
            <p className="mt-1 text-[13px] text-[#6b7690]">
              상가·오피스텔·아파트의 매매가와 임대 조건을 넣으면 취득세·공실·대출이자를 반영한 실제 수익률과 월 현금흐름을
              보여 줍니다.
            </p>
          </div>
          <RentalCalculator />
        </section>

        <section
          id="panel-loan"
          role="tabpanel"
          aria-labelledby="tab-loan"
          hidden={tab !== "loan"}
          className={tab === "loan" ? "fade-up" : undefined}
        >
          <div className="mb-5">
            <h3 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#0b1b3f]">대출이자 · DSR 비교 계산기</h3>
            <p className="mt-1 text-[13px] text-[#6b7690]">
              원리금균등·원금균등·만기일시 세 방식을 한 번에 비교하고, 연소득 기준 DSR과 스트레스 DSR까지 확인하세요.
            </p>
          </div>
          <LoanCalculator />
        </section>

        <section
          id="panel-cheongyak"
          role="tabpanel"
          aria-labelledby="tab-cheongyak"
          hidden={tab !== "cheongyak"}
          className={tab === "cheongyak" ? "fade-up" : undefined}
        >
          <div className="mb-5">
            <h3 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#0b1b3f]">청약 가점 자동 계산기</h3>
            <p className="mt-1 text-[13px] text-[#6b7690]">
              무주택 기간·부양가족 수·청약통장 가입기간만 넣으면 84점 만점 가점이 항목별로 자동 계산됩니다.
            </p>
          </div>
          <CheongyakCalculator />
        </section>
      </div>
    </div>
  );
}
