"use client";

import { useEffect, useMemo, useState } from "react";
import { calcCheongyak, monthsBetween } from "@/lib/calculators";
import { num } from "@/lib/format";
import { CopyShareButton, DateField, MetricRow, SelectField } from "@/components/ui";

const STORAGE_KEY = "recalc.cheongyak.v1";

function yearsAgoISO(years: number): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() - years);
  return d.toISOString().slice(0, 10);
}

const DEPENDENT_OPTIONS = [
  { label: "0명 (본인만)", value: "0" },
  { label: "1명", value: "1" },
  { label: "2명", value: "2" },
  { label: "3명", value: "3" },
  { label: "4명", value: "4" },
  { label: "5명", value: "5" },
  { label: "6명 이상", value: "6" },
];

const SCORE_ROWS = [
  { key: "homeless", label: "무주택 기간", max: 32, hint: "만 30세부터 기산" },
  { key: "dependent", label: "부양가족 수", max: 35, hint: "1명당 5점" },
  { key: "account", label: "청약통장 가입기간", max: 17, hint: "15년 이상 만점" },
] as const;

export default function CheongyakCalculator() {
  const [homelessStart, setHomelessStart] = useState("");
  const [dependents, setDependents] = useState(0);
  const [accountStart, setAccountStart] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          homelessStart?: string;
          dependents?: number;
          accountStart?: string;
        };
        if (typeof parsed.homelessStart === "string") setHomelessStart(parsed.homelessStart);
        if (typeof parsed.dependents === "number") setDependents(parsed.dependents);
        if (typeof parsed.accountStart === "string") setAccountStart(parsed.accountStart);
      }
    } catch {
      /* 기본값 */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ homelessStart, dependents, accountStart }));
    } catch {
      /* 무시 */
    }
  }, [homelessStart, dependents, accountStart, loaded]);

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const homelessMonths = monthsBetween(homelessStart, today);
  const accountMonths = monthsBetween(accountStart, today);
  const r = calcCheongyak({ homelessMonths, dependents, accountMonths });

  const scores = {
    homeless: r.homelessScore,
    dependent: r.dependentScore,
    account: r.accountScore,
  };

  const summary = [
    "【부동산 계산소 — 청약 가점 계산】",
    `무주택 기간 ${num(homelessMonths / 12, 1)}년 → ${r.homelessScore}점 / 32점`,
    `부양가족 ${dependents}명 → ${r.dependentScore}점 / 35점`,
    `청약통장 ${num(accountMonths / 12, 1)}년 → ${r.accountScore}점 / 17점`,
    `총점 ${r.total}점 / 84점`,
    "(민영주택 일반공급 가점제 기준, 참고용)",
  ].join("\n");

  const verdict =
    r.total >= 70
      ? "상위권 가점입니다. 인기 단지도 노려볼 수 있는 점수대예요."
      : r.total >= 55
        ? "중간 이상 가점입니다. 단지·지역에 따라 당첨 가능성이 갈립니다."
        : "가점만으로 인기 단지를 뚫기는 쉽지 않은 점수대입니다. 특별공급(신혼부부·생애최초 등) 자격도 함께 확인해 보세요.";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
      <div className="space-y-5">
        <div className="grid gap-4">
          <DateField
            id="cy-homeless"
            label="무주택이 시작된 시점"
            value={homelessStart}
            onChange={setHomelessStart}
            hint="만 30세 도달일 또는 그 이후"
          />
          <div className="chips">
            <button type="button" className="chip" onClick={() => setHomelessStart(yearsAgoISO(3))}>
              3년 전
            </button>
            <button type="button" className="chip" onClick={() => setHomelessStart(yearsAgoISO(5))}>
              5년 전
            </button>
            <button type="button" className="chip" onClick={() => setHomelessStart(yearsAgoISO(10))}>
              10년 전
            </button>
            <button type="button" className="chip" onClick={() => setHomelessStart(yearsAgoISO(15))}>
              15년 이상
            </button>
            <button type="button" className="chip" onClick={() => setHomelessStart("")}>
              지우기
            </button>
          </div>
        </div>

        <SelectField
          id="cy-dependents"
          label="부양가족 수 (본인 제외)"
          value={String(dependents)}
          onChange={(v) => setDependents(Number(v))}
          options={DEPENDENT_OPTIONS}
          hint="3년 이상 같은 주소에 등록된 가족"
        />

        <div className="grid gap-4">
          <DateField
            id="cy-account"
            label="청약통장 가입일"
            value={accountStart}
            onChange={setAccountStart}
            hint="가입기간 15년 이상이면 만점"
          />
          <div className="chips">
            <button type="button" className="chip" onClick={() => setAccountStart(yearsAgoISO(1))}>
              1년 전
            </button>
            <button type="button" className="chip" onClick={() => setAccountStart(yearsAgoISO(5))}>
              5년 전
            </button>
            <button type="button" className="chip" onClick={() => setAccountStart(yearsAgoISO(10))}>
              10년 전
            </button>
            <button type="button" className="chip" onClick={() => setAccountStart(yearsAgoISO(15))}>
              15년 전
            </button>
            <button type="button" className="chip" onClick={() => setAccountStart("")}>
              지우기
            </button>
          </div>
        </div>

        <p className="rounded-xl bg-[#f4f6fa] px-3.5 py-3 text-[12.5px] leading-relaxed text-[#5b6784]">
          민영주택 일반공급 가점제(84점) 기준입니다. 무주택기간은 만 30세가 된 날부터 계산하며, 30세 이전에 혼인했다면
          혼인신고일부터 계산합니다. 부양가족은 3년 이상 같은 주소지에 등록된 배우자·직계존비속 등이 기준이고, 청약통장
          가입기간은 순수 납입 인정 기간과 다를 수 있습니다. 세부 기준은 공고문을 확인하세요.
        </p>
      </div>

      <div className="space-y-4">
        <div className="result-hero">
          <div className="result-kicker">나의 청약 가점 (84점 만점)</div>
          <div className="result-big tnum mt-1">
            {r.total}
            <span className="unit">/ 84점</span>
          </div>
          <div className="mt-3 text-[13px] leading-relaxed text-[#c8d3ea]">{verdict}</div>
          <div className="result-grid mt-4">
            {SCORE_ROWS.map((row) => (
              <div className="result-cell" key={row.key}>
                <div className="k">
                  {row.label} <span className="text-[#8fa0c4]">/ {row.max}</span>
                </div>
                <div className="v gold tnum">
                  {scores[row.key]}점
                  <span className="ml-1 text-[11px] font-medium text-[#a9b8d8]">({row.hint})</span>
                </div>
              </div>
            ))}
            <div className="result-cell">
              <div className="k">총점</div>
              <div className="v green tnum">{r.total}점</div>
            </div>
          </div>
        </div>

        <div className="card card-pad">
          <div className="space-y-3.5">
            {SCORE_ROWS.map((row) => (
              <div key={row.key}>
                <div className="mb-1 flex items-baseline justify-between text-[12.5px]">
                  <span className="font-semibold text-[#33405e]">{row.label}</span>
                  <span className="tnum font-bold text-[#16213c]">
                    {scores[row.key]} / {row.max}
                  </span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(scores[row.key] / row.max) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <dl className="mt-4">
            <MetricRow label="무주택 기간" value={`${num(homelessMonths / 12, 1)}년`} />
            <MetricRow label="청약통장 가입기간" value={`${num(accountMonths / 12, 1)}년`} />
            <MetricRow label="부양가족 수" value={`${dependents}명`} />
          </dl>
          <div className="mt-4">
            <CopyShareButton buildText={() => summary} />
          </div>
        </div>
      </div>
    </div>
  );
}
