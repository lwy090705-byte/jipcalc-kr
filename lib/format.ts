/** 표시 형식 도우미 (금액 단위: 만원) */

export function num(n: number, digits = 0): string {
  if (!Number.isFinite(n)) return "-";
  const fixed = Number.isFinite(n) ? n : 0;
  return fixed.toLocaleString("ko-KR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/** 만원 단위 숫자 → "1,250만원" (100만원 미만은 소수 1자리) */
export function manwon(n: number): string {
  if (!Number.isFinite(n)) return "-";
  const digits = Math.abs(n) < 100 ? 1 : 0;
  return `${num(n, digits)}만원`;
}

/** 만원 단위 숫자 → "5억 3,000만원" (한눈에 큰 금액 읽기) */
export function eok(n: number, opts: { unit?: boolean } = {}): string {
  if (!Number.isFinite(n)) return "-";
  const unit = opts.unit !== false;
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  const eokPart = Math.floor(abs / 10000);
  const manPart = Math.round(abs % 10000);
  let out = "";
  if (eokPart > 0) out += `${eokPart}억`;
  if (manPart > 0 || eokPart === 0) {
    out += `${eokPart > 0 ? " " : ""}${num(manPart)}만`;
  }
  return `${sign}${out}${unit ? "원" : ""}`;
}

export function pct(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return "-";
  return `${num(n, digits)}%`;
}

export function years(n: number): string {
  if (!Number.isFinite(n)) return "-";
  if (n < 1) return `${Math.round(n * 12)}개월`;
  return `${num(n, 1)}년`;
}

/** "12,300" / "1억 2,300" 같은 입력을 만원 숫자로 */
export function parseAmount(raw: string): number {
  const cleaned = raw.replace(/[^\d.-]/g, "");
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : 0;
}

export const todayISO = () => new Date().toISOString().slice(0, 10);
