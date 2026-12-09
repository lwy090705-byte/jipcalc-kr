"""부동산 계산소 — 실서버/로컬 검증 (390x844, 1280x800)

사용:
    python3 scripts/verify.py https://example.vercel.app downloads/out --prefix live
"""

import json
import re
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3100"
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else "downloads/realestate-calc-2026-12-10")
PREFIX = sys.argv[3] if len(sys.argv) > 3 else "local"
OUT.mkdir(parents=True, exist_ok=True)

results = {"base": BASE, "errors": [], "checks": [], "screens": []}


def check(name, ok, detail=""):
    results["checks"].append({"name": name, "ok": bool(ok), "detail": str(detail)[:400]})
    print(("PASS " if ok else "FAIL ") + name + (f" :: {detail}" if detail else ""))


def shot(page, name):
    path = OUT / f"{PREFIX}-{name}.png"
    page.screenshot(path=str(path))
    results["screens"].append(str(path))


with sync_playwright() as pw:
    browser = pw.chromium.launch()

    for label, (w, h) in [("mobile", (390, 844)), ("desktop", (1280, 800))]:
        ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=2 if w < 500 else 1)
        page = ctx.new_page()
        console_errors = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: console_errors.append(f"pageerror: {e}"))

        page.goto(BASE + "/", wait_until="networkidle")
        check(f"{label}: title", "부동산 계산소" in page.title(), page.title())
        check(f"{label}: h1", page.locator("h1").count() == 1)
        shot(page, f"{label}-01-hero")

        # 가로 넘침 없음
        overflow = page.evaluate(
            "() => ({sw: document.documentElement.scrollWidth, iw: window.innerWidth})"
        )
        check(f"{label}: no horizontal overflow", overflow["sw"] <= overflow["iw"] + 1, overflow)

        # 헤더: 모바일에서는 CTA 숨김, 데스크톱에서는 보이고 글자색 흰색
        cta = page.evaluate(
            """() => { const a=document.querySelector('.site-header .desktop-only');
              if(!a) return {w:0,color:''};
              const cs=getComputedStyle(a); return {w:Math.round(a.getBoundingClientRect().width), color:cs.color}; }"""
        )
        if label == "mobile":
            check("mobile: header CTA hidden", cta["w"] == 0, cta)
        else:
            check("desktop: header CTA visible", cta["w"] > 0 and cta["color"] == "rgb(255, 255, 255)", cta)

        # 임대수익률 기본값 = 5.11%
        page.locator("#calculator").scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        rental_big = page.locator("#panel-rental .result-big").inner_text()
        check(f"{label}: rental default ROE 5.11%", "5.11" in rental_big, rental_big)
        shot(page, f"{label}-02-rental")

        # 값 변경 → 결과 변화
        price = page.locator("#rental-price")
        price.fill("80000")
        page.wait_for_timeout(200)
        rental_big2 = page.locator("#panel-rental .result-big").inner_text()
        check(f"{label}: rental reacts to price", rental_big2 != rental_big, f"{rental_big} -> {rental_big2}")
        page.locator("#panel-rental .result-hero").scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        shot(page, f"{label}-02b-rental-result")
        # 복사 버튼 토스트
        page.locator("#panel-rental .btn-gold").click()
        page.wait_for_timeout(300)
        toast = page.locator("#panel-rental span[aria-live]").inner_text()
        check(f"{label}: copy feedback", "복사" in toast, toast)

        # 대출 탭
        page.locator("#tab-loan").click()
        page.wait_for_timeout(250)
        loan_cards = page.locator("#panel-loan .rounded-2xl.border")
        check(f"{label}: loan 3 methods", loan_cards.count() >= 3, loan_cards.count())
        loan_text = page.locator("#panel-loan").inner_text()
        check(f"{label}: loan total interest", "2억 4,722만원" in loan_text, "2억 4,722만원" in loan_text)
        check(f"{label}: loan DSR", "30.4%" in loan_text, "30.4%" in loan_text)
        page.locator("#panel-loan .result-hero").scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        shot(page, f"{label}-03-loan")

        # 청약 탭
        page.locator("#tab-cheongyak").click()
        page.wait_for_timeout(250)
        page.get_by_role("button", name="10년 전").first.click()
        page.wait_for_timeout(250)
        cy_text = page.locator("#panel-cheongyak").inner_text()
        cy_big = page.locator("#panel-cheongyak .result-big").inner_text()
        cy_num = int(re.match(r"\d+", cy_big.strip()).group()) if re.match(r"\d+", cy_big.strip()) else 0
        check(f"{label}: cheongyak total", "/ 84점" in cy_big and cy_num > 10, cy_big)
        page.locator("#panel-cheongyak .result-hero").scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        shot(page, f"{label}-04-cheongyak")

        # 콘솔 오류
        check(f"{label}: console errors = 0", len(console_errors) == 0, console_errors[:5])

        # 주요 페이지 상태
        for path in ["/privacy", "/terms", "/about", "/guide/rental-yield", "/guide/loan", "/guide/cheongyak", "/ads.txt", "/robots.txt", "/sitemap.xml"]:
            resp = page.request.get(BASE + path)
            check(f"{label}: GET {path} 200", resp.status == 200, resp.status)

        if label == "mobile":
            page.goto(BASE + "/guide/cheongyak", wait_until="networkidle")
            shot(page, "mobile-05-guide")
            page.goto(BASE + "/about", wait_until="networkidle")
            shot(page, "mobile-06-about")
        else:
            page.goto(BASE + "/", wait_until="networkidle")
            page.screenshot(path=str(OUT / f"{PREFIX}-desktop-07-full.png"), full_page=True)
            results["screens"].append(str(OUT / f"{PREFIX}-desktop-07-full.png"))

        ctx.close()

    browser.close()

fails = [c for c in results["checks"] if not c["ok"]]
print("\n=== SUMMARY ===")
print(f"checks: {len(results['checks'])}, failed: {len(fails)}")
for f in fails:
    print("FAILED:", f)
(OUT / f"{PREFIX}-report.json").write_text(json.dumps(results, ensure_ascii=False, indent=2))
sys.exit(1 if fails else 0)
