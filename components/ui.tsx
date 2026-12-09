"use client";

import { useEffect, useRef, useState } from "react";

type NumberFieldProps = {
  id: string;
  label: string;
  value: number;
  onChange: (v: number) => void;
  suffix?: string;
  hint?: string;
  min?: number;
  max?: number;
  step?: number;
  presets?: { label: string; value: number }[];
};

export function NumberField({
  id,
  label,
  value,
  onChange,
  suffix,
  hint,
  min = 0,
  max,
  step = 1,
  presets,
}: NumberFieldProps) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        <span>{label}</span>
        {hint ? <span className="field-hint">{hint}</span> : null}
      </label>
      <div className="input-wrap">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={Number.isFinite(value) ? value : 0}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const next = Number(e.target.value);
            onChange(Number.isFinite(next) ? next : 0);
          }}
        />
        {suffix ? <span className="input-suffix">{suffix}</span> : null}
      </div>
      {presets && presets.length > 0 ? (
        <div className="chips">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              className="chip"
              onClick={() => onChange(p.value)}
              aria-label={`${label} ${p.label}로 설정`}
            >
              {p.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

type DateFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
};

export function DateField({ id, label, value, onChange, hint }: DateFieldProps) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        <span>{label}</span>
        {hint ? <span className="field-hint">{hint}</span> : null}
      </label>
      <div className="input-wrap">
        <input id={id} type="date" value={value} max="2100-12-31" onChange={(e) => onChange(e.target.value)} />
      </div>
    </div>
  );
}

type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
  hint?: string;
};

export function SelectField({ id, label, value, onChange, options, hint }: SelectFieldProps) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        <span>{label}</span>
        {hint ? <span className="field-hint">{hint}</span> : null}
      </label>
      <div className="input-wrap">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function MetricRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "positive" | "negative";
}) {
  return (
    <div className="metric-row">
      <dt>{label}</dt>
      <dd className={tone ?? ""}>{value}</dd>
    </div>
  );
}

export function CopyShareButton({ buildText, label = "결과 요약 복사" }: { buildText: () => string; label?: string }) {
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const flash = (msg: string) => {
    setToast(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 2200);
  };

  const copy = async () => {
    const text = buildText();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        flash("결과 요약을 복사했어요");
        return;
      }
      throw new Error("clipboard unavailable");
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        flash("결과 요약을 복사했어요");
      } catch {
        flash("복사에 실패했어요. 화면의 숫자를 직접 선택해 주세요.");
      }
    }
  };

  const share = async () => {
    const text = buildText();
    const nav = navigator as Navigator & { share?: (data: ShareData) => Promise<void> };
    if (nav.share) {
      try {
        await nav.share({ title: "부동산 계산소 — 계산 결과", text });
        return;
      } catch {
        /* 사용자가 공유를 취소한 경우 */
      }
    } else {
      void copy();
    }
  };

  return (
    <div className="relative flex flex-wrap gap-2">
      <button type="button" className="btn btn-gold flex-1" onClick={copy}>
        {label}
      </button>
      <button type="button" className="btn btn-ghost" onClick={share}>
        <span aria-hidden>↗</span>
        공유
      </button>
      <span aria-live="polite" className="sr-only">
        {toast}
      </span>
      {toast ? (
        <span className="pointer-events-none absolute -top-9 left-0 rounded-lg bg-[#0b1b3f] px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
          {toast}
        </span>
      ) : null}
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  desc,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mb-6">
      {eyebrow ? (
        <div className="mb-2 text-[12px] font-bold tracking-[0.14em] text-[#a07f3f] uppercase">{eyebrow}</div>
      ) : null}
      <h2 className="text-[23px] font-extrabold tracking-[-0.035em] text-[#0b1b3f] sm:text-[26px]">{title}</h2>
      {desc ? <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-[#5b6784]">{desc}</p> : null}
    </div>
  );
}
