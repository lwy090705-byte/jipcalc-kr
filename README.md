# 부동산 계산소 (realestate-calc-kr)

임대수익률 · 대출이자/DSR · 청약 가점을 한 화면에서 계산하는 한국어 실용 웹앱입니다.

- **스택**: Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript
- **배포**: Vercel (GitHub `lwy090705-byte/realestate-calc-kr` 연동)
- **도메인**: https://realestate-calc-kr.vercel.app

## 계산기

| 탭 | 입력 | 결과 |
| --- | --- | --- |
| 임대수익률 | 매매가·보증금·월세·공실률·대출금·금리·취득세율·기타비용·관리비 | 취득세, 총투자금, 자기자본, 순수익률, 자기자본수익률(ROE), 월 현금흐름, 회수 기간, LTV |
| 대출이자·DSR | 대출금·연 금리·기간·연소득·스트레스 가산금리 | 원리금균등/원금균등/만기일시의 월 상환액·총이자·총 상환액, DSR·스트레스 DSR |
| 청약 가점 | 무주택 시작일·부양가족 수·청약통장 가입일 | 무주택 32점·부양가족 35점·통장 17점, 총점 84점 |

## 콘텐츠·SEO

- 가이드: `/guide/rental-yield`, `/guide/loan`, `/guide/cheongyak`
- 법적 페이지: `/privacy`, `/terms`, `/about` (문의 lwy2016@naver.com)
- `ads.txt` (ca-pub-3800755907918334), `robots.txt`, `sitemap.xml`, OpenGraph 이미지, JSON-LD(WebApplication·FAQPage)

## 계산 가정

- 모든 금액 단위는 **만원**, 비율은 **%**.
- 임대수익률의 대출은 **이자만 상환**하는 조건으로 계산합니다.
- 표면 수익률 = 연 임대수입 ÷ 매매가, 순수익률 = 연 순수익 ÷ 총투자금, 자기자본수익률 = 연 순수익 ÷ 자기자본.
- 청약 가점은 민영주택 일반공급 가점제(84점) 기준입니다.

## 개발

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build
```

계산 로직은 `lib/calculators.ts`, 표시 형식은 `lib/format.ts`에 분리되어 있습니다.

## 검증

`scripts/verify.py`는 Playwright로 390×844·1280×800에서 탭 계산, 복사 버튼, 주요 페이지 응답, 콘솔 오류, 가로 넘침을 검사합니다.

```bash
python3 scripts/verify.py https://realestate-calc-kr.vercel.app downloads/realestate-calc-2026-12-10 live
```
